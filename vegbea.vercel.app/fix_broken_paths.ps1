$directory = "c:\Users\LENOVO\Desktop\ecommerce\vegbea.vercel.app"
$htmlFiles = Get-ChildItem -Path $directory -Filter *.html

$replacements = @{
    'images/products/organic/"' = 'images/products/organic/product-1.jpg"'
    'data-src="images/products/organic/"' = 'data-src="images/products/organic/product-1.jpg"'
    'src="images/products/organic/"' = 'src="images/products/organic/product-1.jpg"'
    "3/4 sleeve t shirts" = "Farm Fresh Vegetables"
    "t shirts" = "fresh produce"
    "shirts" = "fresh produce"
    "tops farm-fresh" = "organic vegetables"
    "fresh organic tops" = "fresh organic produce"
    "lived-in look" = "farm-to-table freshness"
    "Pleated sleeve design" = "naturally grown"
    "sew seaming front" = "organic harvest"
    "tops dressy casual" = "organic produce"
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

