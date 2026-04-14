$baseUrl = "https://vegbea.vercel.app"
$localDir = "c:\Users\LENOVO\Desktop\ecommerce\vegbea.vercel.app"
$htmlFiles = Get-ChildItem -Path $localDir -Filter *.html

# 1. Re-Download to get original template content (with Electronics, Fashion, etc. terms)
foreach ($file in $htmlFiles) {
    if ($file.Name -match "restore_.*|download_.*|cleanup.*") { continue }

    $url = "$baseUrl/$($file.Name)"
    $destination = $file.FullName
    try {
        Invoke-WebRequest -Uri $url -OutFile $destination -UseBasicParsing
        # Write-Host "Restored $($file.Name)"
    } catch {
        # Silent fail or try index if organic fails? 
        # We assume the user wants the state from this source.
    }
}

# 2. Apply ONLY Branding Replacements (No Category Mapping)
# This restores the site to "vegbea" but with the original "Multipurpose" categories (Men, Women, Electronics).

$brandingReplacements = @(
    @{ O="Vegbea"; N="vegbea" },
    @{ O="themesflat.com"; N="vegbea.com" },
    @{ O="Themesflat"; N="vegbea" },
    @{ O="support@Vegbea.com"; N="support@vegbea.com" },
    @{ O="Multipurpose eCommerce HTML Template"; N="Multipurpose Store" },
    @{ O="vegbea vegbea"; N="vegbea" }
)

foreach ($file in $htmlFiles) {
    if ($file.Name -match "restore_.*|download_.*|cleanup.*") { continue }
    
    Write-Host "Rebranding $($file.Name)..."
    try {
        $content = Get-Content -Path $file.FullName -Raw -Encoding UTF8
    } catch { continue }
    
    $anyChanges = $false
    
    foreach ($item in $brandingReplacements) {
        if ($content.Contains($item.O)) {
            $content = $content.Replace($item.O, $item.N)
            $anyChanges = $true
        }
    }
    
    if ($anyChanges) {
        $content | Set-Content -Path $file.FullName -Encoding UTF8
    }
}

