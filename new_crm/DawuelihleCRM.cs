// Dawuelihle CRM - Native Launcher
// Compile with: csc.exe /target:winexe /out:DawuelihleCRM.exe /icon:favicon.ico DawuelihleCRM.cs
// Or use the .NET Framework csc.exe directly

using System;
using System.Diagnostics;
using System.IO;
using System.Reflection;
using System.Windows.Forms;

namespace DawuelihleCRM
{
    public class Program
    {
        [STAThread]
        public static void Main()
        {
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            
            // Get the directory where this executable is located
            string exeDir = Path.GetDirectoryName(Assembly.GetExecutingAssembly().Location);
            string indexPath = Path.Combine(exeDir, "index.html");
            
            if (!File.Exists(indexPath))
            {
                MessageBox.Show(
                    "index.html not found!\n\nPlease ensure this executable is in the same folder as the CRM files.",
                    "Dawuelihle CRM - Error",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Error
                );
                return;
            }
            
            // Find Edge
            string edgePath = FindEdge();
            if (string.IsNullOrEmpty(edgePath))
            {
                MessageBox.Show(
                    "Microsoft Edge not found!\n\nDawuelihle CRM requires Microsoft Edge to run.",
                    "Dawuelihle CRM - Error",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Error
                );
                return;
            }
            
            // Launch Edge in App Mode
            string fileUrl = new Uri(indexPath).AbsoluteUri;
            string userDataDir = Path.Combine(
                Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                "DawuelihleCRM"
            );
            
            Process.Start(new ProcessStartInfo
            {
                FileName = edgePath,
                Arguments = string.Format("--app=\"{0}\" --user-data-dir=\"{1}\" --window-size=1400,900 --new-window", fileUrl, userDataDir),
                UseShellExecute = true
            });
        }
        
        private static string FindEdge()
        {
            string[] possiblePaths = new[]
            {
                @"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
                @"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), @"Microsoft\Edge\Application\msedge.exe")
            };
            
            foreach (string path in possiblePaths)
            {
                if (File.Exists(path)) return path;
            }
            return null;
        }
    }
}