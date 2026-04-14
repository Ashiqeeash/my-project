$directory = "c:\Users\LENOVO\Desktop\ecommerce\vegbea.vercel.app"
$htmlFiles = Get-ChildItem -Path $directory -Filter *.html

$replacements = @{
    "Vemus" = "vegbea"
    "8500 Lorem Street Chicago, IL 55030" = "123 Organic Lane, Farmville, CA 90210"
    "8500 Lorem Street Chicago" = "123 Organic Lane, Farmville"
    "Chicago, IL 55030" = "Farmville, CA 90210"
    "Chicago" = "Farmville"
}

foreach ($file in $htmlFiles) {
    Write-Host "Processing $($file.Name)..."
    $content = Get-Content -Path $file.FullName -Raw -Encoding UTF8
    
    $anyChanges = $false
    
    foreach ($key in $replacements.Keys) {
        if ($content.Contains($key)) {
            $content = $content.Replace($key, $replacements[$key])
            $anyChanges = $true
        }
    }
    
    if ($anyChanges) {
        $content | Set-Content -Path $file.FullName -Encoding UTF8
        Write-Host "Updated $($file.Name)"
    }
}

