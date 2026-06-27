# Simple HTTP Server for NSDS Showcase
# Serves the site directory on http://localhost:8080

$port = 8080
$url = "http://localhost:$port/"

Write-Host "Starting North Star Design System Showcase..." -ForegroundColor Cyan
Write-Host "Server running at: $url" -ForegroundColor Green
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

# Create HTTP listener
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($url)
$listener.Start()

Write-Host "Server started successfully!" -ForegroundColor Green
Write-Host "Open your browser and navigate to:" -ForegroundColor White
Write-Host "  $url`site/index.html" -ForegroundColor Cyan
Write-Host ""

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        
        # Get the requested file path
        $requestedPath = $request.Url.LocalPath.TrimStart('/')
        if ($requestedPath -eq '') {
            $requestedPath = 'site/index.html'
        }
        
        $filePath = Join-Path $PSScriptRoot $requestedPath
        
        # Log the request
        $timestamp = Get-Date -Format "HH:mm:ss"
        Write-Host "[$timestamp] $($request.HttpMethod) $($request.Url.LocalPath)" -ForegroundColor Gray
        
        if (Test-Path $filePath -PathType Leaf) {
            # File exists - serve it
            $content = [System.IO.File]::ReadAllBytes($filePath)
            $response.ContentLength64 = $content.Length
            
            # Set content type based on file extension
            $extension = [System.IO.Path]::GetExtension($filePath).ToLower()
            switch ($extension) {
                '.html' { $response.ContentType = 'text/html; charset=utf-8' }
                '.css'  { $response.ContentType = 'text/css; charset=utf-8' }
                '.js'   { $response.ContentType = 'application/javascript; charset=utf-8' }
                '.json' { $response.ContentType = 'application/json; charset=utf-8' }
                '.png'  { $response.ContentType = 'image/png' }
                '.jpg'  { $response.ContentType = 'image/jpeg' }
                '.jpeg' { $response.ContentType = 'image/jpeg' }
                '.gif'  { $response.ContentType = 'image/gif' }
                '.svg'  { $response.ContentType = 'image/svg+xml' }
                '.ico'  { $response.ContentType = 'image/x-icon' }
                '.woff' { $response.ContentType = 'font/woff' }
                '.woff2' { $response.ContentType = 'font/woff2' }
                '.ttf'  { $response.ContentType = 'font/ttf' }
                default { $response.ContentType = 'application/octet-stream' }
            }
            
            $response.StatusCode = 200
            $response.OutputStream.Write($content, 0, $content.Length)
        }
        else {
            # File not found
            $response.StatusCode = 404
            $html = @"
<!DOCTYPE html>
<html>
<head><title>404 Not Found</title></head>
<body style="font-family: system-ui; padding: 2rem; background: #0a0a0a; color: #fff;">
    <h1>404 - File Not Found</h1>
    <p>The requested file was not found: <code>$requestedPath</code></p>
    <p><a href="/site/index.html" style="color: #D4AF37;">Go to NSDS Showcase Home</a></p>
</body>
</html>
"@
            $buffer = [System.Text.Encoding]::UTF8.GetBytes($html)
            $response.ContentLength64 = $buffer.Length
            $response.ContentType = 'text/html; charset=utf-8'
            $response.OutputStream.Write($buffer, 0, $buffer.Length)
        }
        
        $response.Close()
    }
}
finally {
    $listener.Stop()
    Write-Host "`nServer stopped." -ForegroundColor Yellow
}
