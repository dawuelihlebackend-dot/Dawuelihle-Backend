import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { initializeTestEnvironment, RulesTestEnvironment, assertFails, assertSucceeds } from '@firebase/rules-unit-testing';
import { readFileSync } from 'fs';
import { resolve } from 'path';

describe('Firestore Security Rules', () => {
  let testEnv: RulesTestEnvironment;
  const PROJECT_ID = 'test-project';

  beforeEach(async () => {
    const rules = readFileSync(resolve(__dirname, '../firestore.rules'), 'utf8');
    
    testEnv = await initializeTestEnvironment({
      projectId: PROJECT_ID,
      firestore: { rules }
    });
  });

  afterEach(async () => {
    await testEnv.cleanup();
  });

  // Helper to create test user context
  const createUser = (uid: string, companyId: string, role: string) => 
    testEnv.authenticatedContext(uid, { company_id: companyId, role });

  describe('Helper Functions', () => {
    it('should correctly identify super_admin role', async () => {
      const db = createUser('super-admin', 'company-a', 'super_admin').firestore();
      
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().collection('companies').doc('company-a').set({ name: 'Company A' });
        await context.firestore().collection('companies').doc('company-b').set({ name: 'Company B' });
      });

      // Super admin can read all companies
      await assertSucceeds(db.collection('companies').doc('company-a').get());
      await assertSucceeds(db.collection('companies').doc('company-b').get());
    });

    it('should correctly identify company owner role', async () => {
      const db = createUser('owner', 'company-a', 'owner').firestore();
      
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().collection('companies').doc('company-a').set({ name: 'Company A' });
      });

      await assertSucceeds(db.collection('companies').doc('company-a').get());
      await assertSucceeds(db.collection('companies').doc('company-a').update({ name: 'Updated' }));
    });

    it('should correctly identify company admin role', async () => {
      const db = createUser('admin', 'company-a', 'admin').firestore();
      
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().collection('companies').doc('company-a').set({ name: 'Company A' });
      });

      await assertSucceeds(db.collection('companies').doc('company-a').get());
      await assertSucceeds(db.collection('companies').doc('company-a').update({ name: 'Updated' }));
    });

    it('should correctly identify manager role', async () => {
      const db = createUser('manager', 'company-a', 'manager').firestore();
      
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().collection('items').doc('item-1').set({ company_id: 'company-a', name: 'Item' });
      });

      await assertSucceeds(db.collection('items').doc('item-1').get());
      await assertSucceeds(db.collection('items').doc('item-1').update({ name: 'Updated' }));
    });

    it('should correctly identify employee role', async () => {
      const db = createUser('employee', 'company-a', 'employee').firestore();
      
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().collection('items').doc('item-1').set({ company_id: 'company-a', name: 'Item' });
      });

      await assertSucceeds(db.collection('items').doc('item-1').get());
      await assertFails(db.collection('items').doc('item-1').update({ name: 'Updated' }));
    });
  });

  describe('Company Scoping', () => {
    it('should deny read access to clients from different company', async () => {
      const db = createUser('user-company-a', 'company-a', 'admin').firestore();
      
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().collection('clients').doc('client-b').set({ company_id: 'company-b', name: 'Client B' });
      });

      await assertFails(db.collection('clients').doc('client-b').get());
    });

    it('should allow read access to clients from same company', async () => {
      const db = createUser('user-company-a', 'company-a', 'admin').firestore();
      
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().collection('clients').doc('client-a').set({ company_id: 'company-a', name: 'Client A' });
      });

      await assertSucceeds(db.collection('clients').doc('client-a').get());
    });

    it('should deny create client with different company_id', async () => {
      const db = createUser('user-company-a', 'company-a', 'admin').firestore();

      await assertFails(db.collection('clients').doc('client-new').set({
        company_id: 'company-b',
        name: 'Client B'
      }));
    });

    it('should allow create client with same company_id', async () => {
      const db = createUser('user-company-a', 'company-a', 'admin').firestore();

      await assertSucceeds(db.collection('clients').doc('client-new').set({
        company_id: 'company-a',
        name: 'Client A New'
      }));
    });
  });

  describe('Role-based Access Control', () => {
    it('should allow admin to read all company data', async () => {
      const db = createUser('admin-user', 'company-a', 'admin').firestore();
      
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().collection('clients').doc('client-1').set({ company_id: 'company-a', name: 'Client 1' });
      });

      await assertSucceeds(db.collection('clients').doc('client-1').get());
    });

    it('should deny employee from writing to items', async () => {
      const db = createUser('employee-user', 'company-a', 'employee').firestore();
      
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().collection('items').doc('item-1').set({ company_id: 'company-a', name: 'Item 1' });
      });

      await assertFails(db.collection('items').doc('item-1').update({ name: 'Updated' }));
    });

    it('should allow manager to write to items', async () => {
      const db = createUser('manager-user', 'company-a', 'manager').firestore();
      
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().collection('items').doc('item-1').set({ company_id: 'company-a', name: 'Item 1' });
      });

      await assertSucceeds(db.collection('items').doc('item-1').update({ name: 'Updated' }));
    });

    it('should allow owner to manage company', async () => {
      const db = createUser('owner-user', 'company-a', 'owner').firestore();
      
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().collection('companies').doc('company-a').set({ name: 'Company A' });
      });

      await assertSucceeds(db.collection('companies').doc('company-a').update({ name: 'Updated Company' }));
      await assertSucceeds(db.collection('companies').doc('company-a').delete());
    });

    it('should allow admin to manage company', async () => {
      const db = createUser('admin-user', 'company-a', 'admin').firestore();
      
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().collection('companies').doc('company-a').set({ name: 'Company A' });
      });

      await assertSucceeds(db.collection('companies').doc('company-a').update({ name: 'Updated Company' }));
      await assertFails(db.collection('companies').doc('company-a').delete()); // Only owner/super_admin can delete
    });

    it('should deny manager from managing company', async () => {
      const db = createUser('manager-user', 'company-a', 'manager').firestore();
      
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().collection('companies').doc('company-a').set({ name: 'Company A' });
      });

      await assertFails(db.collection('companies').doc('company-a').update({ name: 'Updated Company' }));
      await assertFails(db.collection('companies').doc('company-a').delete());
    });
  });

  describe('User Profile Access', () => {
    it('should allow users to read own profile', async () => {
      const db = createUser('user-1', 'company-a', 'employee').firestore();
      
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().collection('app_users').doc('user-1').set({ company_id: 'company-a', role: 'employee' });
      });

      await assertSucceeds(db.collection('app_users').doc('user-1').get());
    });

    it('should allow admins to read profiles in same company', async () => {
      const db = createUser('admin-user', 'company-a', 'admin').firestore();
      
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().collection('app_users').doc('user-employee').set({ company_id: 'company-a', role: 'employee' });
      });

      await assertSucceeds(db.collection('app_users').doc('user-employee').get());
    });

    it('should deny users from reading profiles in different company', async () => {
      const db = createUser('user-company-a', 'company-a', 'employee').firestore();
      
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().collection('app_users').doc('user-company-b').set({ company_id: 'company-b', role: 'employee' });
      });

      await assertFails(db.collection('app_users').doc('user-company-b').get());
    });

    it('should allow users to update own profile', async () => {
      const db = createUser('user-1', 'company-a', 'employee').firestore();
      
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().collection('app_users').doc('user-1').set({ company_id: 'company-a', role: 'employee' });
      });

      await assertSucceeds(db.collection('app_users').doc('user-1').update({ displayName: 'New Name' }));
    });

    it('should deny role escalation by non-super-admin', async () => {
      const db = createUser('admin-user', 'company-a', 'admin').firestore();
      
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().collection('app_users').doc('user-employee').set({ company_id: 'company-a', role: 'employee' });
      });

      // Admin cannot promote to super_admin
      await assertFails(db.collection('app_users').doc('user-employee').update({ role: 'super_admin' }));
    });
  });

  describe('Cross-Company Isolation', () => {
    it('should completely isolate company-a from company-b data', async () => {
      const dbA = createUser('user-a', 'company-a', 'admin').firestore();
      const dbB = createUser('user-b', 'company-b', 'admin').firestore();

      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().collection('clients').doc('client-a').set({ company_id: 'company-a', name: 'Client A' });
        await context.firestore().collection('clients').doc('client-b').set({ company_id: 'company-b', name: 'Client B' });
        await context.firestore().collection('deals').doc('deal-a').set({ company_id: 'company-a', title: 'Deal A' });
        await context.firestore().collection('deals').doc('deal-b').set({ company_id: 'company-b', title: 'Deal B' });
      });

      // Company A user should only see company A data
      await assertSucceeds(dbA.collection('clients').doc('client-a').get());
      await assertFails(dbA.collection('clients').doc('client-b').get());
      await assertSucceeds(dbA.collection('deals').doc('deal-a').get());
      await assertFails(dbA.collection('deals').doc('deal-b').get());

      // Company B user should only see company B data
      await assertSucceeds(dbB.collection('clients').doc('client-b').get());
      await assertFails(dbB.collection('clients').doc('client-a').get());
      await assertSucceeds(dbB.collection('deals').doc('deal-b').get());
      await assertFails(dbB.collection('deals').doc('deal-a').get());
    });

    it('should isolate nested collections by company', async () => {
      const dbA = createUser('user-a', 'company-a', 'admin').firestore();
      const dbB = createUser('user-b', 'company-b', 'admin').firestore();

      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().collection('clients').doc('client-a').collection('interactions').doc('int-1')
          .set({ company_id: 'company-a', note: 'Interaction A' });
        await context.firestore().collection('clients').doc('client-b').collection('interactions').doc('int-2')
          .set({ company_id: 'company-b', note: 'Interaction B' });
      });

      await assertSucceeds(dbA.collection('clients').doc('client-a').collection('interactions').doc('int-1').get());
      await assertFails(dbA.collection('clients').doc('client-b').collection('interactions').doc('int-2').get());
      await assertSucceeds(dbB.collection('clients').doc('client-b').collection('interactions').doc('int-2').get());
      await assertFails(dbB.collection('clients').doc('client-a').collection('interactions').doc('int-1').get());
    });
  });

  describe('Unauthenticated Access', () => {
    it('should deny all access to unauthenticated users', async () => {
      const db = testEnv.unauthenticatedContext().firestore();
      
      await assertFails(db.collection('clients').doc('client-1').get());
      await assertFails(db.collection('clients').doc('client-1').set({ company_id: 'company-a', name: 'Client' }));
    });
  });

  describe('Financial Records Access', () => {
    it('should allow manager to read expenses', async () => {
      const db = createUser('manager', 'company-a', 'manager').firestore();
      
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().collection('expenses').doc('exp-1').set({ company_id: 'company-a', amount: 100 });
      });

      await assertSucceeds(db.collection('expenses').doc('exp-1').get());
    });

    it('should deny employee from writing expenses', async () => {
      const db = createUser('employee', 'company-a', 'employee').firestore();
      
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().collection('expenses').doc('exp-1').set({ company_id: 'company-a', amount: 100 });
      });

      await assertFails(db.collection('expenses').doc('exp-1').update({ amount: 200 }));
    });

    it('should allow manager to write expenses', async () => {
      const db = createUser('manager', 'company-a', 'manager').firestore();
      
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().collection('expenses').doc('exp-1').set({ company_id: 'company-a', amount: 100 });
      });

      await assertSucceeds(db.collection('expenses').doc('exp-1').update({ amount: 200 }));
    });
  });

  describe('Audit Log', () => {
    it('should allow any authenticated user to create audit log', async () => {
      const db = createUser('employee', 'company-a', 'employee').firestore();
      
      await assertSucceeds(db.collection('audit_log').doc('log-1').set({
        company_id: 'company-a',
        action: 'test',
        timestamp: new Date()
      }));
    });

    it('should allow admin to read audit log', async () => {
      const db = createUser('admin', 'company-a', 'admin').firestore();
      
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().collection('audit_log').doc('log-1').set({
          company_id: 'company-a',
          action: 'test'
        });
      });

      await assertSucceeds(db.collection('audit_log').doc('log-1').get());
    });

    it('should deny update/delete of audit log', async () => {
      const db = createUser('admin', 'company-a', 'admin').firestore();
      
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().collection('audit_log').doc('log-1').set({
          company_id: 'company-a',
          action: 'test'
        });
      });

      await assertFails(db.collection('audit_log').doc('log-1').update({ action: 'modified' }));
      await assertFails(db.collection('audit_log').doc('log-1').delete());
    });
  });

  describe('Company Invitations', () => {
    it('should allow admin to create invitations', async () => {
      const db = createUser('admin', 'company-a', 'admin').firestore();
      
      await assertSucceeds(db.collection('company_invitations').doc('inv-1').set({
        company_id: 'company-a',
        email: 'newuser@example.com',
        role: 'employee'
      }));
    });

    it('should deny employee from creating invitations', async () => {
      const db = createUser('employee', 'company-a', 'employee').firestore();
      
      await assertFails(db.collection('company_invitations').doc('inv-1').set({
        company_id: 'company-a',
        email: 'newuser@example.com',
        role: 'employee'
      }));
    });
  });
});