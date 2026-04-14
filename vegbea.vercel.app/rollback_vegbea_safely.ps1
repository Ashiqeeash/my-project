$baseUrl = "https://vegbea.vercel.app"
$localDir = "c:\Users\LENOVO\Desktop\ecommerce\vegbea.vercel.app"
$targetFiles = @(
    "index.html",
    "shop-default.html",
    "product-detail.html",
    "view-cart.html",
    "checkout.html",
    "wishlist.html",
    "contact-us.html",
    "about-us.html"
)

foreach ($fileName in $targetFiles) {
    $url = "$baseUrl/$fileName"
    $destination = Join-Path $localDir $fileName
    
    try {
        Write-Host "Restoring $fileName from $url..."
        Invoke-WebRequest -Uri $url -OutFile $destination -UseBasicParsing
    } catch {
        Write-Host "Failed to restore $fileName : $_"
    }
}

# Optional: Ensure branding consistency (Vegbea -> vegbea) just in case
# The downloaded files should enable vegbea branding by default or Themesflat.
# We will do a quick pass to ensure "vegbea" is used if "Themesflat" is present,
# and definitely remove "Vegbea" if it somehow persisted (unlikely with overwrite).

$brandingReplacements = @(
    @{ O="Vegbea"; N="vegbea" },
    @{ O="Themesflat"; N="vegbea" },
    @{ O="support@Vegbea.com"; N="support@vegbea.com" },
    @{ O="Fresh Fruits & Vegetables Shop"; N="Multipurpose Store" }
)

foreach ($fileName in $targetFiles) {
    $filePath = Join-Path $localDir $fileName
    if (Test-Path $filePath) {
        $content = Get-Content -Path $filePath -Raw -Encoding UTF8
        $modified = $false
        
        foreach ($item in $brandingReplacements) {
            if ($content.Contains($item.O)) {
                $content = $content.Replace($item.O, $item.N)
                $modified = $true
            }
        }
        
        if ($modified) {
            $content | Set-Content -Path $filePath -Encoding UTF8
            Write-Host "Applied branding fix to $fileName"
        }
    }
}

Write-Host "Rollback complete."

