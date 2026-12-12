using System;
using System.Drawing;
using System.IO;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

sealed class Bianjing : Form
{
    readonly WebView2 view = new WebView2();
    FormWindowState previous;
    readonly string page = new Uri(Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "index.html")).AbsoluteUri;

    [STAThread]
    static void Main()
    {
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        Application.Run(new Bianjing());
    }

    public Bianjing()
    {
        Text = "汴京入画 · 画师游记";
        Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath);
        StartPosition = FormStartPosition.CenterScreen;
        ClientSize = new Size(1280, 760);
        MinimumSize = new Size(800, 520);
        WindowState = FormWindowState.Maximized;
        var profile = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "BianjingScroll", "WebView2");
        view.CreationProperties = new CoreWebView2CreationProperties { UserDataFolder = profile };
        view.Dock = DockStyle.Fill;
        view.DefaultBackgroundColor = Color.FromArgb(230, 224, 202);
        Controls.Add(view);
    }

    protected override async void OnShown(EventArgs e)
    {
        base.OnShown(e);
        try
        {
            await view.EnsureCoreWebView2Async();
        }
        catch (Exception ex)
        {
            MessageBox.Show(this, "无法启动 WebView2。可用 Chrome 或 Edge 打开同目录的 index.html。\n\n" + ex.Message, Text);
            Close();
            return;
        }
        var core = view.CoreWebView2;
        core.Settings.AreDefaultContextMenusEnabled = false;
        core.Settings.IsZoomControlEnabled = false;
        core.ContainsFullScreenElementChanged += delegate { Fullscreen(core.ContainsFullScreenElement); };
        view.KeyDown += (sender, key) =>
        {
            if (key.KeyCode != Keys.F11) return;
            key.Handled = true;
            Fullscreen(FormBorderStyle != FormBorderStyle.None);
        };
        core.Navigate(page);
        view.Focus();
    }

    void Fullscreen(bool enable)
    {
        if (enable == (FormBorderStyle == FormBorderStyle.None)) return;
        if (enable) previous = WindowState;
        WindowState = FormWindowState.Normal;
        FormBorderStyle = enable ? FormBorderStyle.None : FormBorderStyle.Sizable;
        WindowState = enable ? FormWindowState.Maximized : previous;
    }
}
