(function () {

    const catalogueProducts = [

        {
            id: "rani",
            name: "The Victorian Silk Saree",
            collection: "The Heritage Collection",
            price: "€189.00",
            image: "images/saree.png",
            gallery: [
    {
        src: "images/rani-editorial.png",
        alt: "The Rani Saree full-length editorial"
    },
    {
        src: "images/rani-fabric.png",
        alt: "Antique gold zari fabric close-up"
    },
    {
        src: "images/rani-detail.png",
        alt: "Burgundy embroidered border and draping"
    }
],
            colour: "Royal Gold",
            hex: "#B49A62",
            description: "An ode to regal femininity, inspired by the richness of Indian heritage and timeless elegance.",
            fabric: "A Banarasi silk-inspired piece celebrating traditional weaving and intricate zari craftsmanship.",
            styling: "Pair with antique gold jewellery and a classic clutch for special occasions."
        },

        {
            id: "chikankari",
            name: "The Noor Kurta",
            collection: "The Everyday Edit",
            price: "€88.99",
            image: "images/kruta1.jpg",
            gallery: [
    {
        src: "images/noor-fabric.png",
        alt: "Delicate floral embroidery and pearl detailing"
    },
    {
        src: "images/noor-editorial.png",
        alt: "The Noor Kurta styled for an elegant occasion"
    },
    {
        src: "images/noor-outdoor.png",
        alt: "Contemporary outdoor styling of the Noor Kurta"
    }
],
            colour: "Soft Ivory",
            hex: "#F7F1E7",
            description: "Understated elegance for the modern woman, balancing traditional detailing with effortless sophistication.",
            fabric: "Inspired by delicate Chikankari embroidery and the lightness of cotton.",
            styling: "Style with tailored trousers, minimal jewellery and neutral sandals."
        },

        {
            id: "zoya",
            name: "The Zoya Dupatta",
            collection: "The Signature Accessories",
            price: "€64.99",
            image: "images/dupatta.jpg",
            gallery: [
    {
        src: "images/zoya-fabric.png",
        alt: "Intricate peacock motifs and gold embroidery"
    },
    {
        src: "images/zoya-editorial.png",
        alt: "The Zoya Dupatta styled with an ivory ensemble"
    },
    {
        src: "images/zoya-outdoor.png",
        alt: "The Zoya Dupatta styled for contemporary city fashion"
    }
],
            colour: "Heritage Rose",
            hex: "#B87579",
            description: "A statement accessory that brings a touch of Indian artistry to contemporary wardrobes.",
            fabric: "An embroidered silk-inspired accessory celebrating ornamental textile traditions.",
            styling: "Drape over a monochromatic ensemble to introduce texture and colour."
        },

        {
            id: "meher",
            name: "The Meher Saree",
            collection: "Timeless Heritage Collection",
            price: "€169.00",
            image: "images/homepagesaree.jpeg",
            gallery: [
    {
        src: "images/meher-fabric.png",
        alt: "Ivory floral embroidery close-up"
    },
    {
        src: "images/meher-detail.png",
        alt: "Embroidered blouse and saree detailing"
    },
    {
        src: "images/meher-outdoor.png",
        alt: "Meher Saree styled in an Italian villa"
    }
],
            colour: "Pearl Ivory",
            hex: "#F7F1E7",
            description: "A celebration of quiet luxury, combining graceful draping with a refined contemporary aesthetic.",
            fabric: "Inspired by traditional Indian textiles and delicate decorative detailing.",
            styling: "Complete the ensemble with pearl earrings and understated metallic accessories."
        },

        {
            id: "gulnaar",
            name: "The Gulnaar Saree",
            collection: "Regal Elegance Collection",
            price: "€219.00",
            image: "images/homepagesaree2.jpeg",
            gallery: [
    {
        src: "images/burgundy-closeup.png",
        alt: "Burgundy silk and intricate gold zari detailing"
    },
    {
        src: "images/burgundy-studio.png",
        alt: "Burgundy saree luxury studio campaign"
    },
    {
        src: "images/burgundy-outdoor.png",
        alt: "Burgundy saree styled with contemporary Italian elegance"
    }
],
            colour: "Deep Burgundy",
            hex: "#722F37",
            description: "An expression of timeless femininity, inspired by the richness of Indian textile traditions and contemporary elegance.",
            fabric: "Inspired by luxurious Indian silk weaving and ornamental zari craftsmanship.",
            styling: "Pair with antique gold jewellery, a structured clutch and elegant heels."
        },

        {
            id: "noorani",
            name: "The Noorani Kurta",
            collection: "Contemporary Heritage Collection",
            price: "€109.00",
            image: "images/homepagekurta1.jpeg",
            gallery: [
    {
        src: "images/pinkkurta-closeup.png",
        alt: "Blush pink kurta floral embroidery close-up"
    },
    {
        src: "images/pinkkurta-studio.png",
        alt: "Blush pink embroidered kurta studio campaign"
    },
    {
        src: "images/pinkkurta-outdoor.png",
        alt: "Pink kurta styled with contemporary Italian elegance"
    }
],
            colour: "Emerald Green",
            hex: "#315548",
            description: "A harmonious fusion of traditional Indian silhouettes and understated modern sophistication.",
            fabric: "Inspired by decorative embroidery and traditional Indian textile techniques.",
            styling: "Combine with tailored trousers and delicate gold accessories."
        },

        {
            id: "sunehri",
            name: "The Sunehri Saree",
            collection: "The Royal Edit",
            price: "€249.00",
            image: "images/homepagesaree4.jpeg",
            gallery: [
    {
        src: "images/gold-closeup.png",
        alt: "Antique gold saree with intricate floral embroidery"
    },
    {
        src: "images/gold-studio.png",
        alt: "Antique gold embroidered saree studio campaign"
    },
    {
        src: "images/gold-outdoor.png",
        alt: "Antique gold saree styled in a contemporary Italian setting"
    }
],
            colour: "Antique Gold",
            hex: "#B49A62",
            description: "A luminous statement piece celebrating the artistry and grandeur of India's textile heritage.",
            fabric: "Inspired by rich brocade patterns and traditional metallic zari embroidery.",
            styling: "Let the garment shine with minimal accessories and classic footwear."
        },

        {
            id: "nisha",
            name: "The Nisha Saree",
            collection: "Midnight Elegance Collection",
            price: "€189.00",
            image: "images/homepagesaree3.jpeg",
            gallery: [
    {
        src: "images/emerald-closeup.png",
        alt: "Emerald green saree with intricate gold floral embroidery"
    },
    {
        src: "images/emerald-studio.png",
        alt: "Emerald saree luxury studio campaign"
    },
    {
        src: "images/emerald-outdoor.png",
        alt: "Emerald saree styled with contemporary Milanese elegance"
    }
],
            colour: "Midnight Black",
            hex: "#201C1C",
            description: "Sophisticated and timeless, designed around the elegance of evening dressing.",
            fabric: "Inspired by fluid Indian textiles and intricate decorative craftsmanship.",
            styling: "Pair with statement earrings and a sleek evening clutch."
        },

        {
            id: "aabha",
            name: "The Aabha Saree",
            collection: "The Festive Edit",
            price: "€199.00",
            image: "images/homepagesaree5.jpeg",
            gallery: [
    {
        src: "images/black-closeup.png",
        alt: "Black silk saree with silver zari detailing"
    },
    {
        src: "images/black-studio.png",
        alt: "Black and silver saree luxury studio campaign"
    },
    {
        src: "images/black-outdoor.png",
        alt: "Black silk saree styled on the streets of Milan"
    }
],
            colour: "Festive Rose",
            hex: "#A65D70",
            description: "A joyful expression of heritage, femininity and the beauty of celebratory dressing.",
            fabric: "Inspired by elaborate Indian embroidery and festive textile traditions.",
            styling: "Complement with traditional jewellery and elegant embroidered accessories."
        }

    ];


    // Identify which product the visitor has selected

    const parameters = new URLSearchParams(window.location.search);

    const productId = parameters.get("id");

    const selectedProduct = catalogueProducts.find(
        product => product.id === productId
    );


    // Display the selected product

    const productDetail = document.getElementById("product-detail");

    if (productDetail) {

        if (selectedProduct) {

            document.getElementById("detail-name").textContent =
                selectedProduct.name;

            document.getElementById("detail-collection").textContent =
                selectedProduct.collection;

            document.getElementById("detail-price").textContent =
                selectedProduct.price;

// Individual product image carousel

const galleryImages = [
    {
        src: selectedProduct.image,
        alt: selectedProduct.name
    },
    ...(selectedProduct.gallery || [])
];

const mainPhoto = document.getElementById("detail-image");
const galleryControls = document.getElementById("product-gallery-controls");
const thumbnailContainer = document.getElementById("gallery-thumbnails");

let currentImage = 0;

function showProductImage(index) {

    currentImage = (index + galleryImages.length) % galleryImages.length;

    mainPhoto.src = galleryImages[currentImage].src;
    mainPhoto.alt = galleryImages[currentImage].alt;

    document.querySelectorAll(".gallery-thumbnail").forEach(
        function (button, position) {

            button.setAttribute(
                "aria-pressed",
                position === currentImage ? "true" : "false"
            );

        }
    );

    document.getElementById("gallery-counter").textContent =
        (currentImage + 1) + " / " + galleryImages.length;
}


// Create clickable thumbnails

galleryImages.forEach(function (photo, index) {

    const button = document.createElement("button");

    button.type = "button";
    button.className = "gallery-thumbnail";
    button.setAttribute("aria-label", "View: " + photo.alt);

    const image = document.createElement("img");

    image.src = photo.src;
    image.alt = "";

    button.appendChild(image);

    button.addEventListener("click", function () {
        showProductImage(index);
    });

    thumbnailContainer.appendChild(button);

});


// Previous and next controls

document.getElementById("gallery-prev")
    .addEventListener("click", function () {
        showProductImage(currentImage - 1);
    });

document.getElementById("gallery-next")
    .addEventListener("click", function () {
        showProductImage(currentImage + 1);
    });


// Show controls only for products with multiple images

galleryControls.hidden = galleryImages.length <= 1;

showProductImage(0);

            document.getElementById("detail-description").textContent =
                selectedProduct.description;

            document.getElementById("detail-colour").textContent =
                selectedProduct.colour;

            document.getElementById("detail-swatch").style.backgroundColor =
                selectedProduct.hex;

            document.getElementById("detail-fabric").textContent =
                selectedProduct.fabric;

            document.getElementById("detail-styling").textContent =
                selectedProduct.styling;

            document.getElementById("product-enquiry").href =
                "contact.html?product=" + encodeURIComponent(selectedProduct.id);

            document.title = selectedProduct.name + " | Casa Zari";

            productDetail.hidden = false;

        } else {

            document.getElementById("product-unavailable").hidden = false;

        }

    }


    // Automatically fill the product enquiry message

    const enquiryId = parameters.get("product");

    const enquiryProduct = catalogueProducts.find(
        product => product.id === enquiryId
    );

    const enquiryForm = document.querySelector("#contact-form");

    if (enquiryForm && enquiryProduct) {

        const messageBox = enquiryForm.querySelector("textarea");

        if (messageBox && !messageBox.value) {

            messageBox.value =
                "Hello Casa Zari, I would like to enquire about " +
                enquiryProduct.name + ".";

        }

    }

})();