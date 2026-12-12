param([Parameter(Mandatory=$true)][string]$Sdk)
$ErrorActionPreference='Stop'
$root=Split-Path -Parent $PSScriptRoot
$release=Join-Path $root 'Win64'
$managed=Join-Path $Sdk 'lib\net462'
$compiler=Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
New-Item -ItemType Directory -Force -Path $release | Out-Null
$core=Join-Path $managed 'Microsoft.Web.WebView2.Core.dll'
$forms=Join-Path $managed 'Microsoft.Web.WebView2.WinForms.dll'
$loader=Join-Path $Sdk 'runtimes\win-x64\native\WebView2Loader.dll'
Copy-Item -LiteralPath $core,$forms,$loader,(Join-Path $root 'index.html'),(Join-Path $root 'README.md') -Destination $release
foreach($file in 'LICENSE.txt','NOTICE.txt'){
 Copy-Item -LiteralPath (Join-Path $Sdk $file) -Destination (Join-Path $release "WebView2-$file")
}
Add-Type -AssemblyName System.Drawing
$image=New-Object Drawing.Bitmap 64,64
$graphics=[Drawing.Graphics]::FromImage($image)
$graphics.Clear([Drawing.Color]::FromArgb(149,45,32))
$graphics.TextRenderingHint=[Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$ivory=[Drawing.Brushes]::Cornsilk
$graphics.DrawRectangle([Drawing.Pen]::new($ivory,2),3,3,57,57)
$font=[Drawing.Font]::new('KaiTi',45,[Drawing.GraphicsUnit]::Pixel)
$graphics.DrawString('汴',$font,$ivory,2,8)
$ico=[Drawing.Icon]::FromHandle($image.GetHicon())
$path=Join-Path $env:TEMP 'bianjing-scroll.ico'
$stream=[IO.File]::Open($path,'Create')
$ico.Save($stream)
$stream.Close()
$graphics.Dispose()
$image.Dispose()
$exe=Join-Path $release '汴京入画.exe'
& $compiler /nologo /target:winexe /platform:x64 /optimize+ /codepage:65001 "/win32icon:$path" "/out:$exe" "/reference:$core" "/reference:$forms" (Join-Path $PSScriptRoot 'Program.cs')
if($LASTEXITCODE -ne 0){throw 'C# build failed'}
Get-Item -LiteralPath $exe | Select-Object FullName,Length
