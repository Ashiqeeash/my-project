$file = "home-organic.html"
$content = Get-Content -Path $file -Raw -Encoding UTF8

$term = "Storage & Digital Devices"
$termRegex = [regex]::Escape($term) -replace "\\ ", "\s+" # "Storage\s+&\s+Digital\s+Devices"

Write-Host "Testing regex: $termRegex"

if ($content -match $termRegex) {
    Write-Host "Term regex MATCHES content directly."
} else {
    Write-Host "Term regex DOES NOT match content directly."
}

$optionPattern = "(?is)<option[^>]*>(?:(?!</option>).)*?$termRegex(?:(?!</option>).)*?</option>"
Write-Host "Testing option pattern: $optionPattern"

if ($content -match $optionPattern) {
    Write-Host "Option pattern MATCHES."
    $content = [regex]::Replace($content, $optionPattern, "REMOVED_OPTION")
    # $content | Set-Content -Path "test_output.html" -Encoding UTF8
    Write-Host "Replacement simulated."
} else {
    Write-Host "Option pattern DOES NOT MATCH."
}

# Check for just 'Storage' to see what's there
if ($content -match "Storage") {
    Write-Host "Found 'Storage' in text."
    # Print context
    $match = [regex]::Match($content, ".{0,20}Storage.{0,50}")
    Write-Host "Context: $($match.Value)"
}
