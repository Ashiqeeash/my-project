$baseUrl = "https://vegbea.vercel.app"
$localDir = "c:\Users\LENOVO\Desktop\ecommerce\vegbea.vercel.app"
$htmlFiles = Get-ChildItem -Path $localDir -Filter *.html

# 1. Reset to Template State
foreach ($file in $htmlFiles) {
    if ($file.Name -match "restore_.*|download_.*|cleanup.*|rollback.*") { continue }
    $url = "$baseUrl/$($file.Name)"
    $destination = $file.FullName
    try {
        # Check integrity or just overwrite to be safe
        Invoke-WebRequest -Uri $url -OutFile $destination -UseBasicParsing
    } catch { }
}

# 2. Strict Fruit & Vegetable Mapping (No Meat/Dairy/Seafood)
# This fulfills "replace [with] fruits and vegitable items details"

$replacements = @(
    # Branding
    @{ O="Vegbea"; N="vegbea" },
    @{ O="themesflat.com"; N="vegbea.com" },
    @{ O="Themesflat"; N="vegbea" },
    @{ O="support@Vegbea.com"; N="support@vegbea.com" },
    @{ O="Multipurpose eCommerce HTML Template"; N="Organic Fruits & Veg Shop" },
    @{ O="vegbea vegbea"; N="vegbea" },

    # Fashion Template -> Fruits/Veg Pairs
    @{ O=">Men<"; N=">Fresh Fruits<" },
    @{ O=">Women<"; N=">Fresh Vegetables<" },
    @{ O=">Accessories<"; N=">Organic Seeds<" },
    @{ O=">Dress<"; N=">Leafy Greens<" },
    @{ O=">Dresses<"; N=">Root Vegetables<" },
    @{ O=">Bras<"; N=">Fresh Salads<" },
    @{ O=">Footwear<"; N=">Herbs & Spices<" },
    @{ O=">Underwear<"; N=">Sprouts<" },
    @{ O=">T-shirts<"; N=">Seasonal Fruits<" },
    @{ O=">Shirts<"; N=">Citrus Fruits<" },
    @{ O=">Shoes<"; N=">Garden Tools<" },
    @{ O="Jewelry"; N="Fresh Nuts" },
    @{ O="Cosmetic"; N="Organic Oils" },
    @{ O="Pet Store"; N="Planters" },
    @{ O="Sneaker"; N="Dried Fruits" },
    @{ O="Watch"; N="Fresh Juices" },
    @{ O="Electric Market"; N="Farmers Market" },
    
    # Electronics Template -> Fruits/Veg Mappings (Avoid Meat/Dairy)
    @{ O="Apple products"; N="Fresh Apples" },
    @{ O="apple-products"; N="apples" },
    
    @{ O="Audio Equipments"; N="Fruit Smoothies" },
    @{ O="audio-equipments"; N="smoothies" },
    
    @{ O="Camera & Video"; N="Fresh Vegetables" },
    @{ O="camera-video"; N="vegetables" },
    
    @{ O="Game & Room Furniture"; N="Organic Roots" },
    @{ O="game-room-furniture"; N="roots" },
    
    @{ O="Gaming Accessories"; N="Mixed Salads" },
    @{ O="gaming-accessories"; N="salads" },
    
    @{ O="Headphone"; N="Fresh Berries" },
    @{ O="headphone"; N="berries" },
    
    @{ O="Laptop & Tablet"; N="Leafy Greens" },
    @{ O="laptop-tablet"; N="greens" },
    
    @{ O="Server & Workstation"; N="Exotic Fruits" },
    @{ O="server-workstation"; N="exotic" },
    
    @{ O="Smartphone"; N="Citrus Bundle" },
    @{ O="smartphone"; N="citrus" },
    
    @{ O="Smartwatch"; N="Avocados" },
    @{ O="smartwatch"; N="avocados" },
    
    @{ O="Storage & Digital Devices"; N="Tubers & Yams" },
    @{ O="storage-digital-devices"; N="tubers" },
    
    # Generic Template Text Cleanup
    @{ O="rings, necklaces, watches, and other accessories"; N="fresh fruits, organic vegetables, natural juices, and garden herbs" },
    @{ O="Up to 50% off Lorem ipsum dolor sit amet, consectetur adipiscing elit"; N="Get 50% Off on your first order of Fresh Organic Produce!" },
    @{ O="Lorem ipsum dolor sit amet, consectetur adipiscing elit"; N="Experience the freshness of locally sourced organic fruits and vegetables." },
    @{ O="Casual Round Neck T-Shirt"; N="Premium Organic Veggie Box" }
)

foreach ($file in $htmlFiles) {
    if ($file.Name -match "restore_.*|download_.*|cleanup.*|rollback.*") { continue }
    
    Write-Host "Refining $($file.Name)..."
    try {
        $content = Get-Content -Path $file.FullName -Raw -Encoding UTF8
    } catch { continue }
    
    $anyChanges = $false
    
    foreach ($item in $replacements) {
        $key = $item.O
        $val = $item.N
        if ($content.Contains($key)) {
            $content = $content.Replace($key, $val)
            $anyChanges = $true
        }
    }
    
    if ($anyChanges) {
        $content | Set-Content -Path $file.FullName -Encoding UTF8
    }
}

