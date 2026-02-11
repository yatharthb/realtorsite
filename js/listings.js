// Property listings data
const properties = [
    {
        id: 1,
        title: "Modern Family Home",
        image: "property1.jpg",
        address: "1420 Sunset Cliffs Blvd, San Diego, CA 92107",
        price: 725000,
        bedrooms: 4,
        bathrooms: 3,
        sqft: 2200,
        type: "house",
        yearBuilt: 2018,
        features: ["Renovated Kitchen", "Solar Panels", "Two-Car Garage", "Ocean View"],
        condition: "excellent",
        daysOnMarket: 5,
        description: "Stunning modern home with ocean views, open floor plan, and energy-efficient solar panels."
    },
    {
        id: 2,
        title: "Downtown Luxury Condo",
        image: "property2.jpg",
        address: "325 7th Ave #1204, San Diego, CA 92101",
        price: 485000,
        bedrooms: 2,
        bathrooms: 2,
        sqft: 1100,
        type: "condo",
        yearBuilt: 2020,
        features: ["Rooftop Pool", "Concierge", "In-Unit Laundry", "City Views"],
        condition: "excellent",
        daysOnMarket: 12,
        description: "Upscale downtown condo with premium amenities and breathtaking city skyline views."
    },
    {
        id: 3,
        title: "Charming Craftsman Bungalow",
        image: "property3.jpg",
        address: "4567 Kensington Dr, San Diego, CA 92116",
        price: 615000,
        bedrooms: 3,
        bathrooms: 2,
        sqft: 1650,
        type: "house",
        yearBuilt: 1935,
        features: ["Hardwood Floors", "Original Millwork", "Large Backyard", "Updated Plumbing"],
        condition: "good",
        daysOnMarket: 22,
        description: "Classic Craftsman bungalow in the heart of Kensington with original charm and modern updates."
    },
    {
        id: 4,
        title: "Pacific Beach Townhouse",
        image: "sale1.jpg",
        address: "1890 Grand Ave, San Diego, CA 92109",
        price: 560000,
        bedrooms: 3,
        bathrooms: 2.5,
        sqft: 1450,
        type: "townhouse",
        yearBuilt: 2015,
        features: ["Rooftop Deck", "Walk to Beach", "Stainless Appliances", "Attached Garage"],
        condition: "excellent",
        daysOnMarket: 8,
        description: "Steps from the beach, this townhouse features a rooftop deck perfect for sunsets."
    },
    {
        id: 5,
        title: "Hillcrest Urban Condo",
        image: "sale2.jpg",
        address: "3740 Park Blvd #210, San Diego, CA 92103",
        price: 375000,
        bedrooms: 1,
        bathrooms: 1,
        sqft: 780,
        type: "condo",
        yearBuilt: 2010,
        features: ["Walkable Neighborhood", "Gym Access", "Pet Friendly", "Balcony"],
        condition: "good",
        daysOnMarket: 30,
        description: "Stylish condo in one of San Diego's most walkable and vibrant neighborhoods."
    },
    {
        id: 6,
        title: "La Jolla Family Estate",
        image: "property1.jpg",
        address: "7890 Prospect Pl, La Jolla, CA 92037",
        price: 1250000,
        bedrooms: 5,
        bathrooms: 4,
        sqft: 3400,
        type: "house",
        yearBuilt: 2005,
        features: ["Pool & Spa", "Wine Cellar", "Smart Home", "Panoramic Ocean View"],
        condition: "excellent",
        daysOnMarket: 15,
        description: "Luxurious La Jolla estate with pool, spa, and unobstructed ocean panoramas."
    },
    {
        id: 7,
        title: "North Park Townhome",
        image: "property2.jpg",
        address: "3025 University Ave, San Diego, CA 92104",
        price: 495000,
        bedrooms: 2,
        bathrooms: 2,
        sqft: 1200,
        type: "townhouse",
        yearBuilt: 2019,
        features: ["Modern Design", "Energy Efficient", "Community Garden", "Bike Storage"],
        condition: "excellent",
        daysOnMarket: 3,
        description: "Brand-feel townhome in trendy North Park with modern finishes and green features."
    },
    {
        id: 8,
        title: "Mission Valley Starter Home",
        image: "property3.jpg",
        address: "6120 Friars Rd, San Diego, CA 92108",
        price: 340000,
        bedrooms: 2,
        bathrooms: 1,
        sqft: 950,
        type: "condo",
        yearBuilt: 1998,
        features: ["Covered Parking", "Near Trolley", "Community Pool", "Storage Unit"],
        condition: "fair",
        daysOnMarket: 45,
        description: "Affordable entry into the San Diego market with great transit access and amenities."
    },
    {
        id: 9,
        title: "Coronado Beach House",
        image: "sale1.jpg",
        address: "520 Ocean Blvd, Coronado, CA 92118",
        price: 980000,
        bedrooms: 4,
        bathrooms: 3,
        sqft: 2600,
        type: "house",
        yearBuilt: 2012,
        features: ["Beach Access", "Outdoor Kitchen", "Hardwood Floors", "Fireplace"],
        condition: "excellent",
        daysOnMarket: 10,
        description: "Exceptional Coronado beach house with direct beach access and luxury outdoor living."
    }
];

// Calculate recommendation score for a property (0-100)
function calculateScore(property) {
    var score = 0;

    // Value score: price per sqft compared to market average (up to 30 points)
    var pricePerSqft = property.price / property.sqft;
    var avgPricePerSqft = properties.reduce(function(sum, p) { return sum + p.price / p.sqft; }, 0) / properties.length;
    var valueRatio = avgPricePerSqft / pricePerSqft;
    score += Math.min(30, Math.round(valueRatio * 20));

    // Condition score (up to 25 points)
    var conditionScores = { excellent: 25, good: 15, fair: 8 };
    score += conditionScores[property.condition] || 0;

    // Features score: more features = better (up to 20 points)
    score += Math.min(20, property.features.length * 5);

    // Freshness score: fewer days on market = hotter listing (up to 15 points)
    if (property.daysOnMarket <= 7) score += 15;
    else if (property.daysOnMarket <= 14) score += 12;
    else if (property.daysOnMarket <= 30) score += 8;
    else score += 3;

    // Modernity score: newer build (up to 10 points)
    var age = new Date().getFullYear() - property.yearBuilt;
    if (age <= 5) score += 10;
    else if (age <= 15) score += 7;
    else if (age <= 30) score += 4;
    else score += 2;

    return Math.min(100, score);
}

// Format price with commas
function formatPrice(price) {
    return "$" + price.toLocaleString();
}

// Generate a single property card
function createPropertyCard(property, isRecommended) {
    var score = calculateScore(property);
    var scoreClass = score >= 80 ? "score-high" : score >= 60 ? "score-medium" : "score-low";

    var badgeHTML = "";
    if (isRecommended) {
        badgeHTML = '<span class="badge-recommended"><i class="fas fa-award"></i> Top Pick</span>';
    }

    var featuresHTML = property.features.slice(0, 3).map(function(f) {
        return '<span class="feature-tag">' + f + '</span>';
    }).join("");
    if (property.features.length > 3) {
        featuresHTML += '<span class="feature-tag">+' + (property.features.length - 3) + ' more</span>';
    }

    return '<div class="col-md-4 mb-4 animate__animated animate__fadeInUp">' +
        '<div class="card listing-card' + (isRecommended ? ' recommended-card' : '') + '">' +
            '<div class="card-img-wrapper">' +
                '<img src="' + property.image + '" class="card-img-top" alt="' + property.title + '">' +
                badgeHTML +
                '<span class="listing-type-badge">' + property.type + '</span>' +
            '</div>' +
            '<div class="card-body">' +
                '<div class="d-flex justify-content-between align-items-start mb-2">' +
                    '<h5 class="card-title mb-0">' + property.title + '</h5>' +
                    '<span class="score-badge ' + scoreClass + '" title="Recommendation Score">' + score + '</span>' +
                '</div>' +
                '<p class="listing-price">' + formatPrice(property.price) + '</p>' +
                '<p class="card-text text-muted small">' +
                    '<i class="fas fa-map-marker-alt mr-1"></i>' + property.address +
                '</p>' +
                '<div class="listing-details">' +
                    '<span><i class="fas fa-bed"></i> ' + property.bedrooms + ' Beds</span>' +
                    '<span><i class="fas fa-bath"></i> ' + property.bathrooms + ' Baths</span>' +
                    '<span><i class="fas fa-ruler-combined"></i> ' + property.sqft.toLocaleString() + ' sqft</span>' +
                '</div>' +
                '<p class="card-text small mt-2">' + property.description + '</p>' +
                '<div class="listing-features mt-2">' + featuresHTML + '</div>' +
                '<div class="mt-3 d-flex justify-content-between align-items-center">' +
                    '<span class="text-muted small"><i class="fas fa-clock mr-1"></i>' + property.daysOnMarket + ' days on market</span>' +
                    '<a href="#" class="btn btn-sm btn-primary">View Details</a>' +
                '</div>' +
            '</div>' +
        '</div>' +
    '</div>';
}

// Render property listings
function renderListings(propertyList, highlightRecommended) {
    var container = document.getElementById("property-listings");
    var noResults = document.getElementById("no-results");

    if (propertyList.length === 0) {
        container.innerHTML = "";
        noResults.style.display = "block";
        return;
    }

    noResults.style.display = "none";

    // Determine top recommended (top 3 scores)
    var scored = propertyList.map(function(p) {
        return { property: p, score: calculateScore(p) };
    }).sort(function(a, b) { return b.score - a.score; });

    var topIds = [];
    if (highlightRecommended) {
        topIds = scored.slice(0, 3).map(function(s) { return s.property.id; });
    }

    container.innerHTML = propertyList.map(function(p) {
        return createPropertyCard(p, topIds.indexOf(p.id) !== -1);
    }).join("");
}

// Filter and sort properties
function getFilteredProperties() {
    var typeFilter = document.getElementById("filter-type").value;
    var priceFilter = parseInt(document.getElementById("filter-price").value);
    var bedsFilter = parseInt(document.getElementById("filter-beds").value);
    var sortBy = document.getElementById("filter-sort").value;

    var filtered = properties.filter(function(p) {
        if (typeFilter !== "all" && p.type !== typeFilter) return false;
        if (priceFilter > 0 && p.price > priceFilter) return false;
        if (bedsFilter > 0 && p.bedrooms < bedsFilter) return false;
        return true;
    });

    // Sort
    switch (sortBy) {
        case "recommended":
            filtered.sort(function(a, b) { return calculateScore(b) - calculateScore(a); });
            break;
        case "price-low":
            filtered.sort(function(a, b) { return a.price - b.price; });
            break;
        case "price-high":
            filtered.sort(function(a, b) { return b.price - a.price; });
            break;
        case "newest":
            filtered.sort(function(a, b) { return a.daysOnMarket - b.daysOnMarket; });
            break;
        case "sqft":
            filtered.sort(function(a, b) { return b.sqft - a.sqft; });
            break;
    }

    return filtered;
}

// State
var showingRecommended = false;

// Event: Recommend Best Options button
document.getElementById("btn-recommend").addEventListener("click", function() {
    showingRecommended = true;
    document.getElementById("filter-sort").value = "recommended";
    var filtered = getFilteredProperties();

    // Show only top 3 recommended
    var scored = filtered.map(function(p) {
        return { property: p, score: calculateScore(p) };
    }).sort(function(a, b) { return b.score - a.score; });

    var topProperties = scored.slice(0, 3).map(function(s) { return s.property; });

    renderListings(topProperties, true);
    document.getElementById("recommended-banner").style.display = "block";
    document.getElementById("btn-show-all").style.display = "inline-block";
});

// Event: Show All button
document.getElementById("btn-show-all").addEventListener("click", function() {
    showingRecommended = false;
    document.getElementById("recommended-banner").style.display = "none";
    document.getElementById("btn-show-all").style.display = "none";
    renderListings(getFilteredProperties(), false);
});

// Event: Filter changes
["filter-type", "filter-price", "filter-beds", "filter-sort"].forEach(function(id) {
    document.getElementById(id).addEventListener("change", function() {
        showingRecommended = false;
        document.getElementById("recommended-banner").style.display = "none";
        document.getElementById("btn-show-all").style.display = "none";
        renderListings(getFilteredProperties(), document.getElementById("filter-sort").value === "recommended");
    });
});

// Initial render - sorted by recommendation score by default
renderListings(getFilteredProperties(), true);
