Set-Location (Join-Path $PSScriptRoot 'public')
php -d upload_max_filesize=64M -d post_max_size=64M -S 127.0.0.1:8000 server.php
