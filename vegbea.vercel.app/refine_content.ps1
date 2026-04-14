$directory = "c:\Users\LENOVO\Desktop\ecommerce\vegbea.vercel.app"
$htmlFiles = Get-ChildItem -Path $directory -Filter *.html

$replacements = @{
    "Vegbea" = "vegbea"
    "themesflat.com" = "vegbea.com"
    "Themesflat" = "vegbea"
    "support@Vegbea.com" = "support@vegbea.com"
    "Womens" = "Organic"
    "Mens" = "Organic"
    "Women's" = "Organic"
    "Men's" = "Organic"
    "Summer two piece set" = "Premium Organic Veggie Mix"
    "Super soft and comfy fabric" = "Freshly harvested and nutrient-rich"
    "skin-friendly and breathable" = "naturally grown and chemical-free"
    "round neck cute lightweight tops" = "hand-picked seasonal produce"
    "loose fit basic tees" = "organic harvest packs"
    "3/4 sleeve t shirts" = "Farm Fresh Vegetables"
    "t shirts" = "fresh produce"
    "Casual Round Neck T-Shirt" = "Premium Organic Sweet Corn"
    "T-shirt" = "Produce"
    "Hoodie" = "Bundle"
    "Pant" = "Bottle"
    "Jeans" = "Honey"
    "Dress" = "Variety"
    "dressy casual" = "farm-fresh"
    "round neck" = "locally grown"
    "cute lightweight" = "fresh organic"
    ">Men<" = ">Fruits<"
    ">Women<" = ">Vegetables<"
    ">Accessories<" = ">Organic Seeds<"
    ">Dress<" = ">Leafy Greens<"
    ">Dresses<" = ">Root Vegetables<"
    ">Bras<" = ">Berries<"
    ">Footwear<" = ">Fresh Herbs<"
    ">Underwear<" = ">Spices & Grains<"
    ">T-shirts<" = ">Fresh Produce<"
    ">Shirts<" = ">Citrus Fruits<"
    ">Shoes<" = ">Garden Tools<"
    "Jewelry" = "Fresh Nuts"
    "Cosmetic" = "Organic Oils"
    "Pet Store" = "Farm Store"
    "Sneaker" = "Harvest"
    "Watch" = "Freshness"
    "Electric Market" = "Farmers Market"
    "Multipurpose eCommerce HTML Template" = "Organic Food & Grocery Shop"
    "rings, necklaces, watches, and other accessories" = "fresh fruits, organic vegetables, natural juices, and farm-fresh produce"
    ">XS<" = ">250g<"
    ">S<" = ">500g<"
    ">M<" = ">1kg<"
    ">L<" = ">2kg<"
    ">XL<" = ">5kg<"
    ">2XL<" = ">10kg<"
    ">Over size<" = ">Bulk Pack<"
}

$regexReplacements = @{
    "(?i)casual round neck t-shirt" = "Premium Organic Sweet Corn"
    "(?i)womens? tops? farm-fresh" = "Fresh farm produce"
    "(?i)tees" = "produce items"
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit" = "Experience the finest organic produce, hand-picked from local farms and delivered fresh to your doorstep."
    "(?i)images/products/(?!organic/)(product-\d+\.jpg)" = 'images/products/organic/$1'
    "(?i)images/collections/cls-header-(\d+)\.jpg" = 'images/category/cate-shop-$1.jpg'
}

foreach ($file in $htmlFiles) {
    Write-Host "Processing $($file.Name)..."
    $content = Get-Content -Path $file.FullName -Raw -Encoding UTF8
    
    $anyChanges = $false
    
    # Literal replacements (multiple passes might be needed for overlapping terms)
    foreach ($key in $replacements.Keys) {
        if ($content.Contains($key)) {
            $content = $content.Replace($key, $replacements[$key])
            $anyChanges = $true
        }
    }
    
    # Regex replacements
    foreach ($pattern in $regexReplacements.Keys) {
        if ($content -match $pattern) {
            $content = [regex]::Replace($content, $pattern, $regexReplacements[$pattern])
            $anyChanges = $true
        }
    }
    
    if ($anyChanges) {
        $content | Set-Content -Path $file.FullName -Encoding UTF8
        Write-Host "Updated $($file.Name)"
    }
}

