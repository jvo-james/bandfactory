// Hardcoded storefront catalogue snapshot from the Firestore export (2026-12-01).
// Firestore may still overlay live stock and admin edits, but all catalogue records
// have local defaults so the storefront does not depend on a Firestore catalogue read.
const BF_CATALOG_DEFAULTS = [
  {
    "category": "ribbed",
    "styles": {
      "flat": {
        "available": false,
        "stock": 67
      },
      "twisted": {
        "available": false,
        "stock": 18
      }
    },
    "available": false,
    "name": "Cherry Milk",
    "featuredOrder": 1,
    "twistedImage": "images/rtcherry.jpg",
    "hex": "#d9d9d9",
    "color": "Pink & White",
    "imageKey": "ribbed-cherry-milk",
    "price": 15,
    "id": "ribbed-cherry-milk",
    "image": "images/cm.jpg",
    "subtitle": "Pink & white · cheetah-style print",
    "stock": 67,
    "compareAtPrice": null,
    "description": "A statement ribbed hairband with a pink and white animal print. Soft texture meets a playful finish for an easy pop of colour.",
    "images": []
  },
  {
    "id": "ribbed-navy-milk",
    "stock": 87,
    "name": "Navy Milk",
    "subtitle": "Blue & white · cheetah-style print",
    "styles": {
      "twisted": {
        "stock": 19,
        "available": false
      },
      "flat": {
        "stock": 87,
        "available": false
      }
    },
    "price": null,
    "description": "A statement ribbed hairband with a navy blue and white animal print. A bold colour story with the same comfortable ribbed finish.",
    "imageKey": "ribbed-navy-milk",
    "featuredOrder": 2,
    "available": false,
    "category": "ribbed",
    "color": "Blue & White",
    "image": "images/nm.jpg",
    "twistedImage": "images/rtnavy.jpg",
    "images": []
  },
  {
    "category": "ribbed",
    "styles": {
      "twisted": {
        "stock": 0,
        "available": false
      },
      "flat": {
        "available": false,
        "stock": 1
      }
    },
    "available": false,
    "featuredOrder": 3,
    "stock": 1,
    "image": "images/ng.jpg",
    "description": "A statement ribbed hairband in black and gold animal print. Rich, striking and made to finish the look without trying too hard.",
    "twistedImage": "images/rtnoir.jpg",
    "imageKey": "ribbed-noir-gold",
    "name": "Noir Gold",
    "compareAtPrice": null,
    "color": "Black & Gold",
    "id": "ribbed-noir-gold",
    "subtitle": "Black & gold · cheetah-style print",
    "price": 20,
    "hex": "#998629",
    "images": []
  },
  {
    "name": "Black Ribbed Hairband",
    "category": "ribbed",
    "price": null,
    "styles": {
      "twisted": {
        "stock": 10,
        "available": true
      },
      "flat": {
        "available": true,
        "stock": 200
      }
    },
    "available": true,
    "color": "Black",
    "imageKey": "ribbed-black",
    "subtitle": "Black",
    "featuredOrder": 10,
    "description": "Classic ribbed hairband in Black.",
    "stock": 200,
    "id": "ribbed-black",
    "image": "images/rblack.jpg",
    "twistedImage": "images/rtblack.jpg",
    "images": []
  },
  {
    "available": true,
    "id": "ribbed-white",
    "subtitle": "White",
    "stock": 100,
    "featuredOrder": 11,
    "name": "White Ribbed Hairband",
    "price": null,
    "imageKey": "ribbed-white",
    "description": "Classic ribbed hairband in White.",
    "color": "White",
    "category": "ribbed",
    "styles": {
      "twisted": {
        "available": true,
        "stock": 10
      },
      "flat": {
        "available": true,
        "stock": 100
      }
    },
    "image": "images/rwhite.jpg",
    "twistedImage": "images/rtwhite.jpg",
    "images": []
  },
  {
    "image": "images/ryellow.jpg",
    "stock": 100,
    "available": true,
    "imageKey": "ribbed-yellow",
    "compareAtPrice": null,
    "color": "Yellow",
    "featuredOrder": 12,
    "price": 20,
    "styles": {
      "flat": {
        "available": true,
        "stock": 100
      },
      "twisted": {
        "available": true,
        "stock": 10
      }
    },
    "packSize": 1,
    "subtitle": "Yellow",
    "images": [],
    "twistedImage": "images/rtyellow.jpg",
    "hex": "#fff829",
    "category": "ribbed",
    "id": "ribbed-yellow",
    "name": "Yellow Ribbed Hairband",
    "description": "Classic ribbed hairband in Yellow."
  },
  {
    "color": "Baby Pink",
    "subtitle": "Baby Pink",
    "price": null,
    "featuredOrder": 13,
    "stock": 100,
    "id": "ribbed-baby-pink",
    "styles": {
      "twisted": {
        "available": true,
        "stock": 10
      },
      "flat": {
        "available": true,
        "stock": 100
      }
    },
    "imageKey": "ribbed-baby-pink",
    "name": "Baby Pink Ribbed Hairband",
    "category": "ribbed",
    "description": "Classic ribbed hairband in Baby Pink.",
    "available": true,
    "image": "images/rbpink.jpg",
    "twistedImage": "images/rtbabypink.jpg",
    "images": []
  },
  {
    "description": "Classic ribbed hairband in Hot Pink.",
    "name": "Hot Pink Ribbed Hairband",
    "subtitle": "Hot Pink",
    "featuredOrder": 14,
    "stock": 100,
    "available": true,
    "id": "ribbed-hot-pink",
    "price": null,
    "category": "ribbed",
    "color": "Hot Pink",
    "styles": {
      "twisted": {
        "stock": 10,
        "available": true
      },
      "flat": {
        "stock": 100,
        "available": true
      }
    },
    "imageKey": "ribbed-hot-pink",
    "image": "images/rhpink.jpg",
    "twistedImage": "images/rtpink.jpg",
    "images": []
  },
  {
    "price": null,
    "id": "ribbed-olive",
    "imageKey": "ribbed-olive",
    "color": "Chartreuse",
    "category": "ribbed",
    "description": "Classic ribbed hairband in Chartreuse.",
    "name": "Chartreuse Ribbed Hairband",
    "available": true,
    "styles": {
      "twisted": {
        "stock": 0,
        "available": false
      },
      "flat": {
        "stock": 50,
        "available": true
      }
    },
    "featuredOrder": 15,
    "subtitle": "Chartreuse",
    "stock": 50,
    "image": "images/rolive.jpg",
    "twistedImage": "images/rtgreen.jpg",
    "images": []
  },
  {
    "featuredOrder": 16,
    "stock": 15,
    "imageKey": "ribbed-teal",
    "description": "Classic ribbed hairband in Green.",
    "category": "ribbed",
    "name": "Green Ribbed Hairband",
    "color": "Green",
    "styles": {
      "twisted": {
        "available": false,
        "stock": 0
      },
      "flat": {
        "available": false,
        "stock": 15
      }
    },
    "subtitle": "Green",
    "available": false,
    "price": null,
    "id": "ribbed-teal",
    "image": "images/rgreen.jpg",
    "twistedImage": "images/rtchartreuse.jpg",
    "images": []
  },
  {
    "available": false,
    "category": "ribbed",
    "stock": 0,
    "name": "Teal Ribbed Hairband",
    "imageKey": "ribbed-new-teal",
    "price": null,
    "subtitle": "Teal",
    "featuredOrder": 17,
    "color": "Teal",
    "description": "Classic ribbed hairband in Teal.",
    "id": "ribbed-new-teal",
    "styles": {
      "flat": {
        "stock": 0,
        "available": false
      },
      "twisted": {
        "available": false,
        "stock": 18
      }
    },
    "image": "images/rtea.jpg",
    "twistedImage": "images/rtteal.jpg",
    "images": []
  },
  {
    "description": "Classic ribbed hairband in Royal Blue.",
    "stock": 100,
    "available": true,
    "subtitle": "Royal Blue",
    "name": "Royal Blue Ribbed Hairband",
    "color": "Royal Blue",
    "featuredOrder": 18,
    "id": "ribbed-royal-blue",
    "imageKey": "ribbed-royal-blue",
    "styles": {
      "flat": {
        "stock": 100,
        "available": true
      },
      "twisted": {
        "available": true,
        "stock": 10
      }
    },
    "price": null,
    "category": "ribbed",
    "image": "images/rb.jpg",
    "twistedImage": "images/rtrblue.jpg",
    "images": []
  },
  {
    "stock": 50,
    "available": true,
    "subtitle": "Orange",
    "styles": {
      "flat": {
        "stock": 50,
        "available": true
      },
      "twisted": {
        "available": true,
        "stock": 10
      }
    },
    "id": "ribbed-orange",
    "color": "Orange",
    "featuredOrder": 17,
    "imageKey": "ribbed-orange",
    "price": null,
    "category": "ribbed",
    "description": "Classic ribbed hairband in Orange.",
    "name": "Orange Ribbed Hairband",
    "image": "images/rorange.jpg",
    "twistedImage": "images/rtorange.jpg",
    "images": []
  },
  {
    "subtitle": "Burgundy",
    "stock": 50,
    "id": "ribbed-burgundy",
    "featuredOrder": 18,
    "color": "Burgundy",
    "category": "ribbed",
    "description": "Classic ribbed hairband in Burgundy.",
    "styles": {
      "flat": {
        "available": true,
        "stock": 50
      },
      "twisted": {
        "stock": 10,
        "available": true
      }
    },
    "price": null,
    "name": "Burgundy Ribbed Hairband",
    "imageKey": "ribbed-burgundy",
    "available": true,
    "image": "images/rburgundy.jpg",
    "twistedImage": "images/rtburgundy.jpg",
    "images": []
  },
  {
    "subtitle": "Caramel",
    "color": "Caramel",
    "id": "ribbed-mustard",
    "available": true,
    "price": null,
    "styles": {
      "twisted": {
        "stock": 10,
        "available": true
      },
      "flat": {
        "stock": 100,
        "available": true
      }
    },
    "category": "ribbed",
    "stock": 100,
    "name": "Caramel Ribbed Hairband",
    "description": "Classic ribbed hairband in Caramel.",
    "featuredOrder": 19,
    "imageKey": "ribbed-mustard",
    "image": "images/rmustard.jpg",
    "twistedImage": "images/rtcaramel.jpg",
    "images": []
  },
  {
    "price": null,
    "id": "ribbed-flamingo",
    "imageKey": "ribbed-flamingo",
    "featuredOrder": 20,
    "color": "Flamingo",
    "category": "ribbed",
    "name": "Flamingo Ribbed Hairband",
    "available": true,
    "description": "Classic ribbed hairband in Flamingo.",
    "styles": {
      "flat": {
        "stock": 100,
        "available": true
      },
      "twisted": {
        "available": true,
        "stock": 10
      }
    },
    "subtitle": "Flamingo",
    "stock": 100,
    "image": "images/rflamingo.jpg",
    "twistedImage": "images/rtflamingo.jpg",
    "images": []
  },
  {
    "category": "tops",
    "compareAtPrice": null,
    "name": "Second Skin Tee",
    "available": false,
    "id": "second-skin-tee",
    "featuredOrder": 8,
    "description": "A fitted dark brown tee with a smooth second-skin feel. Designed to sit close to the body and work effortlessly with everyday looks.",
    "stock": 0,
    "image": "images/second-skin-tee.jpg",
    "sizes": {
      "2XL": {
        "stock": 5,
        "available": false
      },
      "XS": {
        "stock": 0,
        "available": false
      },
      "XL": {
        "available": false,
        "stock": 2
      },
      "S": {
        "available": false,
        "stock": 4
      },
      "L": {
        "available": false,
        "stock": 5
      },
      "M": {
        "available": false,
        "stock": 4
      }
    },
    "imageKey": "second-skin-tee",
    "color": "Dark Brown",
    "packSize": 1,
    "subtitle": "Dark Brown",
    "price": 70,
    "images": [],
    "twistedImage": ""
  },
  {
    "compareAtPrice": null,
    "available": false,
    "images": [],
    "category": "tops",
    "description": "A three-piece vest top set with one black, one coral and one white piece. Easy staples made for layering, lounging and everyday styling.",
    "id": "essential-vest-top",
    "featuredOrder": 3,
    "price": 150,
    "subtitle": "3-piece set · Black, Coral & White",
    "packSize": 3,
    "color": "3-piece set · Black, Coral & White",
    "name": "Essential Vest Top",
    "imageKey": "essential-vest-top",
    "stock": 0,
    "image": "images/essential-vest-top.jpg",
    "sizes": {
      "S": {
        "available": false,
        "stock": 0
      },
      "L": {
        "stock": 3,
        "available": false
      },
      "XL": {
        "stock": 1,
        "available": false
      }
    },
    "twistedImage": ""
  },
  {
    "name": "Second Skin Long Sleeve",
    "category": "tops",
    "compareAtPrice": null,
    "featuredOrder": 1,
    "imageKey": "second-skin-long-sleeve",
    "description": "A three-piece long sleeve set in white, blue black and nude. Soft, fitted essentials made to move easily from relaxed days to styled looks.",
    "sizes": {
      "S": {
        "available": false,
        "stock": 0
      },
      "XL": {
        "available": false,
        "stock": 0
      },
      "L": {
        "stock": 1,
        "available": false
      },
      "M": {
        "stock": 0,
        "available": false
      }
    },
    "available": false,
    "price": 160,
    "subtitle": "3-piece set · White, Blue Black & Nude",
    "packSize": 3,
    "id": "second-skin-long-sleeve",
    "color": "White, Blue Black & Nude",
    "image": "images/second-skin-long-sleeve.jpg",
    "twistedImage": "",
    "images": []
  },
  {
    "name": "Second Skin Set",
    "subtitle": "White set + hairband",
    "featuredOrder": 2,
    "sizes": {
      "M": {
        "available": true,
        "stock": 0
      },
      "XL": {
        "stock": 1,
        "available": false
      },
      "S": {
        "stock": 0,
        "available": true
      },
      "L": {
        "stock": 0,
        "available": true
      }
    },
    "compareAtPrice": null,
    "category": "sets",
    "price": 120,
    "description": "A clean white coordinated set with a fitted long sleeve top, matching bottoms and a matching hairband. The set includes everything shown in the product image except the socks.",
    "imageKey": "second-set",
    "color": "White",
    "id": "second-set",
    "available": false,
    "image": "images/second-set.jpg",
    "twistedImage": "",
    "images": []
  },
  {
    "featuredOrder": 9,
    "id": "tops-contrast-trim-fitted-top",
    "subtitle": "Chocolate Brown",
    "packSize": 1,
    "available": true,
    "category": "tops",
    "color": "Chocolate Brown",
    "images": [],
    "compareAtPrice": null,
    "price": 90,
    "description": "A fitted short-sleeve top in chocolate brown, finished with a soft cream contrast trim around the neckline and hem. Designed with a flattering close fit and an easy everyday silhouette that pairs beautifully with jeans, skirts or matching bottoms.",
    "sizes": {
      "2XL": {
        "stock": 0,
        "available": true
      },
      "XL": {
        "available": false,
        "stock": 1
      },
      "XS": {
        "available": true,
        "stock": 0
      },
      "S": {
        "available": false,
        "stock": 1
      },
      "L": {
        "available": false,
        "stock": 2
      },
      "M": {
        "stock": 1,
        "available": false
      }
    },
    "name": "Contrast Trim Fitted Top",
    "stock": 0,
    "image": "images/placeholder-top.svg",
    "imageKey": "tops-contrast-trim-fitted-top",
    "twistedImage": ""
  },
  {
    "category": "buttoms",
    "description": "",
    "fulfilment": {
      "date": "",
      "type": "standard"
    },
    "available": true,
    "images": [],
    "stock": 0,
    "image": "images/placeholder-fashion.svg",
    "sizes": {
      "M": {
        "available": true,
        "stock": 0
      },
      "2XL": {
        "available": true,
        "stock": 0
      },
      "S": {
        "stock": 0,
        "available": true
      },
      "L": {
        "available": true,
        "stock": 0
      },
      "XS": {
        "available": true,
        "stock": 0
      },
      "XL": {
        "available": true,
        "stock": 0
      }
    },
    "wholesale": {
      "minQty": 1,
      "tiers": [],
      "enabled": false
    },
    "featuredOrder": 5,
    "compareAtPrice": null,
    "id": "buttoms-flared-skirts",
    "color": "Black",
    "packSize": 1,
    "subtitle": "Black",
    "price": 100,
    "name": "Flared Skirts",
    "imageKey": "buttoms-flared-skirts",
    "twistedImage": ""
  },
  {
    "sizes": {
      "M": {
        "available": true,
        "stock": 0
      },
      "XL": {
        "available": true,
        "stock": 0
      },
      "XS": {
        "available": true,
        "stock": 0
      },
      "2XL": {
        "available": true,
        "stock": 0
      },
      "L": {
        "stock": 0,
        "available": true
      },
      "S": {
        "stock": 0,
        "available": true
      }
    },
    "image": "images/placeholder-fashion.svg",
    "stock": 0,
    "name": "Flared Skirts",
    "price": 80,
    "featuredOrder": 6,
    "packSize": 1,
    "subtitle": "Burgundy",
    "images": [],
    "color": "Burgundy",
    "category": "buttoms",
    "id": "buttoms-flared-skirts-1055",
    "description": "",
    "available": true,
    "compareAtPrice": 100,
    "imageKey": "buttoms-flared-skirts-1055",
    "twistedImage": ""
  },
  {
    "available": true,
    "compareAtPrice": 100,
    "category": "buttoms",
    "description": "",
    "featuredOrder": 7,
    "id": "buttoms-flared-skirts-2768",
    "color": "Blueblack",
    "price": 80,
    "stock": 0,
    "image": "images/placeholder-fashion.svg",
    "sizes": {
      "XL": {
        "available": true,
        "stock": 1
      },
      "XS": {
        "stock": 0,
        "available": true
      },
      "S": {
        "available": true,
        "stock": 0
      },
      "L": {
        "stock": 1,
        "available": true
      },
      "2XL": {
        "available": true,
        "stock": 0
      },
      "M": {
        "available": true,
        "stock": 0
      }
    },
    "images": [],
    "name": "Flared Skirts",
    "subtitle": "Blueblack",
    "packSize": 1,
    "imageKey": "buttoms-flared-skirts-2768",
    "twistedImage": ""
  },
  {
    "packSize": 1,
    "subtitle": "Olive",
    "images": [],
    "description": "",
    "compareAtPrice": 100,
    "name": "Flared Skirts",
    "id": "buttoms-flared-skirts-0551",
    "color": "Olive",
    "price": 80,
    "sizes": {
      "M": {
        "available": true,
        "stock": 2
      },
      "S": {
        "stock": 0,
        "available": true
      },
      "L": {
        "available": true,
        "stock": 0
      },
      "XL": {
        "available": true,
        "stock": 0
      },
      "XS": {
        "stock": 0,
        "available": true
      },
      "2XL": {
        "available": true,
        "stock": 0
      }
    },
    "image": "images/placeholder-fashion.svg",
    "stock": 0,
    "category": "buttoms",
    "featuredOrder": 8,
    "available": true,
    "imageKey": "buttoms-flared-skirts-0551",
    "twistedImage": ""
  },
  {
    "sizes": {
      "2XL": {
        "available": true,
        "stock": 0
      },
      "XS": {
        "available": true,
        "stock": 0
      },
      "XL": {
        "available": true,
        "stock": 0
      },
      "L": {
        "stock": 0,
        "available": true
      },
      "S": {
        "available": true,
        "stock": 12
      },
      "M": {
        "available": true,
        "stock": 5
      }
    },
    "stock": 0,
    "image": "images/placeholder-fashion.svg",
    "featuredOrder": 9,
    "id": "buttoms-velvert",
    "subtitle": "Black",
    "packSize": 1,
    "description": "",
    "color": "Black",
    "price": 80,
    "name": "Velvert Pants",
    "compareAtPrice": 150,
    "available": true,
    "category": "buttoms",
    "images": [],
    "imageKey": "buttoms-velvert",
    "twistedImage": ""
  },
  {
    "category": "buttoms",
    "images": [],
    "description": "",
    "id": "buttoms-flared-skirts-3212",
    "sizes": {
      "M": {
        "available": true,
        "stock": 0
      },
      "2XL": {
        "stock": 0,
        "available": true
      },
      "L": {
        "available": true,
        "stock": 0
      },
      "S": {
        "available": true,
        "stock": 0
      },
      "XL": {
        "stock": 1,
        "available": true
      },
      "XS": {
        "available": true,
        "stock": 0
      }
    },
    "image": "images/placeholder-fashion.svg",
    "stock": 0,
    "featuredOrder": 8,
    "name": "Flared Skirts",
    "price": 80,
    "packSize": 1,
    "subtitle": "Ash",
    "available": true,
    "color": "Ash",
    "compareAtPrice": 100,
    "imageKey": "buttoms-flared-skirts-3212",
    "twistedImage": ""
  },
  {
    "subtitle": "",
    "packSize": 1,
    "description": "",
    "available": true,
    "name": "Denim Wide-Leg Pants 2",
    "images": [],
    "id": "buttoms-denim-wide-leg-pants-0949",
    "image": "images/placeholder-fashion.svg",
    "stock": 0,
    "sizes": {
      "XS": {
        "available": true,
        "stock": 0
      },
      "XL": {
        "available": true,
        "stock": 0
      },
      "S": {
        "stock": 1,
        "available": true
      },
      "L": {
        "available": true,
        "stock": 0
      },
      "2XL": {
        "stock": 0,
        "available": true
      },
      "M": {
        "available": true,
        "stock": 0
      }
    },
    "featuredOrder": 11,
    "color": "",
    "category": "buttoms",
    "price": 80,
    "compareAtPrice": 150,
    "imageKey": "buttoms-denim-wide-leg-pants-0949",
    "twistedImage": ""
  },
  {
    "description": "",
    "subtitle": "",
    "packSize": 1,
    "compareAtPrice": null,
    "available": true,
    "color": "",
    "images": [],
    "featuredOrder": 12,
    "id": "buttoms-denim-wide-leg-pants-5599",
    "price": 150,
    "sizes": {
      "M": {
        "stock": 0,
        "available": true
      },
      "XL": {
        "stock": 0,
        "available": true
      },
      "XS": {
        "available": true,
        "stock": 0
      },
      "S": {
        "available": true,
        "stock": 0
      },
      "L": {
        "stock": 0,
        "available": true
      },
      "2XL": {
        "stock": 0,
        "available": true
      }
    },
    "stock": 0,
    "image": "images/placeholder-fashion.svg",
    "name": "Denim Wide-Leg Pants",
    "category": "buttoms",
    "imageKey": "buttoms-denim-wide-leg-pants-5599",
    "twistedImage": ""
  },
  {
    "description": "",
    "subtitle": "",
    "packSize": 1,
    "images": [],
    "id": "buttoms-statement-wide-leg-pants",
    "featuredOrder": 13,
    "name": "Statement Wide-Leg Pants 4",
    "available": true,
    "category": "buttoms",
    "color": "",
    "price": 80,
    "compareAtPrice": 150,
    "image": "images/placeholder-fashion.svg",
    "stock": 0,
    "sizes": {
      "M": {
        "stock": 0,
        "available": true
      },
      "S": {
        "stock": 2,
        "available": true
      },
      "L": {
        "stock": 0,
        "available": true
      },
      "2XL": {
        "stock": 0,
        "available": true
      },
      "XL": {
        "available": true,
        "stock": 0
      },
      "XS": {
        "stock": 0,
        "available": true
      }
    },
    "imageKey": "buttoms-statement-wide-leg-pants",
    "twistedImage": ""
  },
  {
    "featuredOrder": 4,
    "images": [],
    "category": "buttoms",
    "id": "buttoms-statement-wide-leg-pants-3221",
    "sizes": {
      "XS": {
        "available": true,
        "stock": 0
      },
      "XL": {
        "available": true,
        "stock": 0
      },
      "S": {
        "available": true,
        "stock": 0
      },
      "L": {
        "available": true,
        "stock": 0
      },
      "2XL": {
        "stock": 0,
        "available": true
      },
      "M": {
        "stock": 0,
        "available": true
      }
    },
    "image": "images/placeholder-fashion.svg",
    "stock": 0,
    "description": "",
    "packSize": 1,
    "subtitle": "",
    "compareAtPrice": 150,
    "available": true,
    "name": "Statement Wide-Leg Pants 1",
    "color": "",
    "price": 80,
    "imageKey": "buttoms-statement-wide-leg-pants-3221",
    "twistedImage": ""
  },
  {
    "image": "images/placeholder-fashion.svg",
    "stock": 0,
    "sizes": {
      "L": {
        "available": true,
        "stock": 0
      },
      "S": {
        "available": true,
        "stock": 1
      },
      "2XL": {
        "stock": 0,
        "available": true
      },
      "XL": {
        "available": true,
        "stock": 0
      },
      "XS": {
        "available": true,
        "stock": 0
      },
      "M": {
        "stock": 2,
        "available": true
      }
    },
    "packSize": 1,
    "subtitle": "",
    "compareAtPrice": 150,
    "images": [],
    "name": "Statement Wide-Leg Pants 2",
    "color": "",
    "id": "ribbed-statement-wide-leg-pants",
    "price": 180,
    "available": true,
    "description": "",
    "featuredOrder": 15,
    "styles": {
      "flat": {
        "stock": 0,
        "available": true
      },
      "twisted": {
        "stock": 0,
        "available": true
      }
    },
    "twistedImage": "images/rtcherry.jpg",
    "category": "buttoms",
    "imageKey": "ribbed-statement-wide-leg-pants"
  },
  {
    "name": "Statement Wide-Leg Pants 3",
    "subtitle": "",
    "packSize": 1,
    "image": "images/placeholder-fashion.svg",
    "stock": 0,
    "sizes": {
      "XL": {
        "stock": 0,
        "available": true
      },
      "XS": {
        "available": true,
        "stock": 0
      },
      "S": {
        "stock": 0,
        "available": true
      },
      "L": {
        "stock": 0,
        "available": true
      },
      "2XL": {
        "available": true,
        "stock": 0
      },
      "M": {
        "stock": 1,
        "available": true
      }
    },
    "featuredOrder": 16,
    "price": 80,
    "color": "",
    "id": "buttoms-statement-wide-leg-pants-3755",
    "images": [],
    "available": true,
    "category": "buttoms",
    "compareAtPrice": 150,
    "description": "",
    "imageKey": "buttoms-statement-wide-leg-pants-3755",
    "twistedImage": ""
  },
  {
    "color": "Black",
    "price": 80,
    "packSize": 1,
    "subtitle": "Black",
    "stock": 0,
    "image": "images/placeholder-fashion.svg",
    "sizes": {
      "2XL": {
        "available": true,
        "stock": 0
      },
      "XL": {
        "available": true,
        "stock": 0
      },
      "XS": {
        "stock": 0,
        "available": true
      },
      "S": {
        "available": true,
        "stock": 3
      },
      "L": {
        "stock": 0,
        "available": true
      },
      "M": {
        "available": true,
        "stock": 2
      }
    },
    "id": "buttoms-cauldron-wide-leg-pants",
    "available": true,
    "featuredOrder": 16,
    "category": "buttoms",
    "compareAtPrice": 150,
    "images": [],
    "description": "",
    "name": "Cauldron Wide-Leg Pants",
    "imageKey": "buttoms-cauldron-wide-leg-pants",
    "twistedImage": ""
  },
  {
    "id": "tops-cropped-top",
    "compareAtPrice": null,
    "color": "Chartreuse(Double Lined)",
    "price": 70,
    "sizes": {
      "M": {
        "stock": 1,
        "available": false
      },
      "S": {
        "available": true,
        "stock": 0
      },
      "L": {
        "stock": 0,
        "available": true
      },
      "XL": {
        "available": true,
        "stock": 0
      },
      "XS": {
        "stock": 0,
        "available": true
      },
      "2XL": {
        "stock": 0,
        "available": true
      }
    },
    "packSize": 1,
    "subtitle": "Chartreuse(Double Lined)",
    "available": true,
    "image": "images/placeholder-top.svg",
    "stock": 0,
    "name": "Cropped Top",
    "category": "tops",
    "description": "",
    "featuredOrder": 1,
    "images": [],
    "imageKey": "tops-cropped-top",
    "twistedImage": ""
  },
  {
    "description": "",
    "category": "tops",
    "images": [],
    "name": "Cropped Top",
    "price": 50,
    "compareAtPrice": 70,
    "available": true,
    "color": "Chocolate Brown(Double Lined)",
    "featuredOrder": 1,
    "image": "images/placeholder-top.svg",
    "stock": 0,
    "packSize": 1,
    "subtitle": "Chocolate Brown(Double Lined)",
    "sizes": {
      "XL": {
        "stock": 0,
        "available": false
      },
      "XS": {
        "stock": 0,
        "available": false
      },
      "L": {
        "available": false,
        "stock": 0
      },
      "S": {
        "stock": 0,
        "available": false
      },
      "2XL": {
        "stock": 0,
        "available": false
      },
      "M": {
        "stock": 0,
        "available": true
      }
    },
    "id": "tops-cropped-top-6590",
    "imageKey": "tops-cropped-top-6590",
    "twistedImage": ""
  },
  {
    "name": "Cropped Top",
    "id": "tops-cropped-top-7133",
    "category": "tops",
    "featuredOrder": 1,
    "price": 70,
    "color": "White(Double Lined)",
    "available": true,
    "subtitle": "White(Double Lined)",
    "packSize": 1,
    "images": [],
    "compareAtPrice": null,
    "image": "images/placeholder-top.svg",
    "stock": 0,
    "sizes": {
      "M": {
        "stock": 1,
        "available": false
      },
      "2XL": {
        "stock": 0,
        "available": true
      },
      "XS": {
        "available": true,
        "stock": 0
      },
      "XL": {
        "available": true,
        "stock": 0
      },
      "S": {
        "available": true,
        "stock": 0
      },
      "L": {
        "available": true,
        "stock": 0
      }
    },
    "description": "",
    "imageKey": "tops-cropped-top-7133",
    "twistedImage": ""
  },
  {
    "price": 70,
    "compareAtPrice": null,
    "color": "Black(Double Lined)",
    "name": "Cropped Top",
    "featuredOrder": 1,
    "available": false,
    "image": "images/placeholder-top.svg",
    "stock": 0,
    "packSize": 1,
    "subtitle": "Black(Double Lined)",
    "sizes": {
      "M": {
        "available": false,
        "stock": 3
      },
      "2XL": {
        "stock": 0,
        "available": true
      },
      "L": {
        "available": true,
        "stock": 0
      },
      "S": {
        "stock": 0,
        "available": true
      },
      "XS": {
        "available": true,
        "stock": 0
      },
      "XL": {
        "stock": 1,
        "available": false
      }
    },
    "description": "",
    "images": [],
    "category": "tops",
    "id": "tops-cropped-top-5987",
    "imageKey": "tops-cropped-top-5987",
    "twistedImage": ""
  },
  {
    "description": "",
    "images": [],
    "category": "tops",
    "compareAtPrice": null,
    "packSize": 1,
    "subtitle": "Black",
    "color": "Black",
    "price": 70,
    "id": "tops-second-skin-tee",
    "available": false,
    "sizes": {
      "XS": {
        "stock": 0,
        "available": true
      },
      "XL": {
        "stock": 1,
        "available": false
      },
      "S": {
        "available": false,
        "stock": 4
      },
      "L": {
        "stock": 3,
        "available": false
      },
      "2XL": {
        "stock": 0,
        "available": true
      },
      "M": {
        "stock": 3,
        "available": false
      }
    },
    "featuredOrder": 1,
    "stock": 0,
    "image": "images/placeholder-top.svg",
    "name": "Second Skin Tee",
    "imageKey": "tops-second-skin-tee",
    "twistedImage": ""
  },
  {
    "images": [],
    "description": "",
    "id": "tops-isla-top",
    "available": true,
    "category": "tops",
    "featuredOrder": 1,
    "compareAtPrice": 80,
    "subtitle": "Soft Pink(Double Lined)",
    "packSize": 1,
    "color": "Soft Pink(Double Lined)",
    "price": 60,
    "sizes": {
      "XL": {
        "stock": 0,
        "available": true
      },
      "XS": {
        "stock": 0,
        "available": true
      },
      "S": {
        "available": true,
        "stock": 0
      },
      "L": {
        "available": true,
        "stock": 0
      },
      "2XL": {
        "available": true,
        "stock": 0
      },
      "M": {
        "available": true,
        "stock": 0
      }
    },
    "stock": 0,
    "image": "images/placeholder-top.svg",
    "name": "Isla Top",
    "imageKey": "tops-isla-top",
    "twistedImage": ""
  },
  {
    "id": "tops-isla-top-1334",
    "category": "tops",
    "images": [],
    "name": "Isla Top",
    "featuredOrder": 1,
    "sizes": {
      "S": {
        "stock": 0,
        "available": true
      },
      "L": {
        "stock": 0,
        "available": true
      },
      "XS": {
        "stock": 0,
        "available": true
      },
      "XL": {
        "available": true,
        "stock": 0
      },
      "2XL": {
        "stock": 0,
        "available": true
      },
      "M": {
        "available": false,
        "stock": 3
      }
    },
    "stock": 0,
    "image": "images/placeholder-top.svg",
    "available": true,
    "description": "",
    "color": "Hot Pink(Double Lined)",
    "subtitle": "Hot Pink(Double Lined)",
    "packSize": 1,
    "compareAtPrice": 80,
    "price": 60,
    "imageKey": "tops-isla-top-1334",
    "twistedImage": ""
  },
  {
    "name": "Isla Top",
    "packSize": 1,
    "subtitle": "Black(Double Lined)",
    "id": "tops-isla-top-1887",
    "compareAtPrice": 80,
    "description": "",
    "price": 60,
    "color": "Black(Double Lined)",
    "featuredOrder": 1,
    "category": "tops",
    "images": [],
    "image": "images/placeholder-top.svg",
    "stock": 0,
    "available": true,
    "sizes": {
      "XS": {
        "stock": 0,
        "available": false
      },
      "XL": {
        "available": false,
        "stock": 0
      },
      "M": {
        "available": false,
        "stock": 2
      },
      "S": {
        "stock": 0,
        "available": false
      },
      "L": {
        "stock": 0,
        "available": false
      },
      "2XL": {
        "stock": 0,
        "available": false
      }
    },
    "imageKey": "tops-isla-top-1887",
    "twistedImage": ""
  },
  {
    "stock": 0,
    "image": "images/placeholder-top.svg",
    "sizes": {
      "M": {
        "available": true,
        "stock": 0
      },
      "XL": {
        "stock": 0,
        "available": false
      },
      "XS": {
        "available": false,
        "stock": 0
      },
      "2XL": {
        "available": false,
        "stock": 0
      },
      "S": {
        "available": false,
        "stock": 0
      },
      "L": {
        "stock": 0,
        "available": true
      }
    },
    "available": true,
    "images": [],
    "color": "Black(Double Lined)",
    "packSize": 1,
    "subtitle": "Black(Double Lined)",
    "id": "tops-sleeveless-second-skin",
    "price": 60,
    "description": "sleeveless double-lined top",
    "compareAtPrice": 80,
    "category": "tops",
    "featuredOrder": 1,
    "name": "Sleeveless Second Skin",
    "imageKey": "tops-sleeveless-second-skin",
    "twistedImage": ""
  },
  {
    "description": "sleeveless double-lined top",
    "subtitle": "Chocolate Brown(Double Lined)",
    "packSize": 1,
    "id": "tops-sleeveless-second-skin-9763",
    "available": true,
    "sizes": {
      "XL": {
        "stock": 0,
        "available": false
      },
      "XS": {
        "available": false,
        "stock": 0
      },
      "S": {
        "stock": 0,
        "available": false
      },
      "L": {
        "available": false,
        "stock": 0
      },
      "M": {
        "stock": 0,
        "available": false
      },
      "2XL": {
        "stock": 0,
        "available": false
      }
    },
    "images": [],
    "stock": 0,
    "image": "images/placeholder-top.svg",
    "featuredOrder": 1,
    "name": "Sleeveless Second Skin",
    "category": "tops",
    "price": 60,
    "compareAtPrice": 80,
    "color": "Chocolate Brown(Double Lined)",
    "imageKey": "tops-sleeveless-second-skin-9763",
    "twistedImage": ""
  },
  {
    "subtitle": "Black(Double Lined)",
    "packSize": 1,
    "image": "images/placeholder-top.svg",
    "stock": 0,
    "sizes": {
      "S": {
        "stock": 0,
        "available": true
      },
      "L": {
        "available": true,
        "stock": 0
      },
      "XL": {
        "available": true,
        "stock": 0
      },
      "XS": {
        "stock": 0,
        "available": true
      },
      "2XL": {
        "stock": 0,
        "available": true
      },
      "M": {
        "available": true,
        "stock": 0
      }
    },
    "featuredOrder": 1,
    "color": "Black(Double Lined)",
    "price": 65,
    "available": false,
    "description": "",
    "images": [],
    "name": "Long Sleeve Second Skin",
    "category": "tops",
    "id": "tops-long-sleeve-second-skin",
    "compareAtPrice": null,
    "imageKey": "tops-long-sleeve-second-skin",
    "twistedImage": ""
  },
  {
    "description": "",
    "name": "Long Sleeve Second Skin",
    "packSize": 1,
    "subtitle": "Violet",
    "id": "tops-long-sleeve-second-skin-7182",
    "sizes": {
      "M": {
        "available": false,
        "stock": 1
      },
      "2XL": {
        "stock": 0,
        "available": true
      },
      "L": {
        "available": true,
        "stock": 0
      },
      "S": {
        "stock": 0,
        "available": true
      },
      "XS": {
        "available": true,
        "stock": 0
      },
      "XL": {
        "stock": 0,
        "available": true
      }
    },
    "stock": 0,
    "image": "images/placeholder-top.svg",
    "price": 80,
    "compareAtPrice": null,
    "color": "Violet",
    "available": false,
    "category": "tops",
    "featuredOrder": 1,
    "images": [],
    "imageKey": "tops-long-sleeve-second-skin-7182",
    "twistedImage": ""
  },
  {
    "color": "Dark Brown(Double Lined)",
    "price": null,
    "stock": 0,
    "image": "images/placeholder-top.svg",
    "category": "tops",
    "sizes": {
      "2XL": {
        "stock": 0,
        "available": true
      },
      "S": {
        "stock": 0,
        "available": true
      },
      "L": {
        "stock": 0,
        "available": true
      },
      "M": {
        "stock": 0,
        "available": true
      },
      "XL": {
        "available": true,
        "stock": 0
      },
      "XS": {
        "stock": 0,
        "available": true
      }
    },
    "subtitle": "Dark Brown(Double Lined)",
    "packSize": 1,
    "images": [],
    "description": "",
    "featuredOrder": 1,
    "available": false,
    "name": "Long Sleeve Second Skin",
    "id": "tops-long-sleeve-second-skin-0825",
    "compareAtPrice": 80,
    "imageKey": "tops-long-sleeve-second-skin-0825",
    "twistedImage": ""
  },
  {
    "name": "Celeste Top",
    "featuredOrder": 99,
    "compareAtPrice": 80,
    "images": [],
    "description": "",
    "subtitle": "Double Lined",
    "packSize": 1,
    "available": false,
    "category": "tops",
    "image": "images/placeholder-top.svg",
    "stock": 0,
    "sizes": {
      "M": {
        "stock": 0,
        "available": true
      },
      "S": {
        "available": true,
        "stock": 0
      },
      "L": {
        "stock": 0,
        "available": true
      },
      "XL": {
        "stock": 0,
        "available": true
      },
      "XS": {
        "available": true,
        "stock": 0
      },
      "2XL": {
        "available": true,
        "stock": 0
      }
    },
    "price": null,
    "id": "tops-celeste-top",
    "color": "Double Lined",
    "imageKey": "tops-celeste-top",
    "twistedImage": ""
  },
  {
    "price": null,
    "available": false,
    "description": "",
    "color": "Royal Blue(Double Lined)",
    "id": "tops-halter-neck-top",
    "compareAtPrice": 60,
    "sizes": {
      "S": {
        "stock": 0,
        "available": true
      },
      "L": {
        "stock": 0,
        "available": true
      },
      "2XL": {
        "stock": 0,
        "available": true
      },
      "M": {
        "available": true,
        "stock": 0
      },
      "XL": {
        "stock": 0,
        "available": true
      },
      "XS": {
        "stock": 0,
        "available": true
      }
    },
    "category": "tops",
    "stock": 0,
    "image": "images/placeholder-top.svg",
    "featuredOrder": 1,
    "subtitle": "Royal Blue(Double Lined)",
    "packSize": 1,
    "name": "Halter Neck Top",
    "images": [],
    "imageKey": "tops-halter-neck-top",
    "twistedImage": ""
  },
  {
    "hex": "#d9d9d9",
    "images": [],
    "twistedImage": "",
    "category": "ribbed",
    "available": false,
    "compareAtPrice": null,
    "packSize": 1,
    "subtitle": "Black & White",
    "color": "Black & White",
    "id": "ribbed-coal-milk",
    "price": 20,
    "stock": 0,
    "image": "images/ribbed-placeholder.svg",
    "styles": {
      "twisted": {
        "stock": 0,
        "available": false
      },
      "flat": {
        "available": false,
        "stock": 0
      }
    },
    "description": "",
    "name": "Coal Milk",
    "featuredOrder": 99,
    "imageKey": "ribbed-coal-milk"
  },
  {
    "category": "sets",
    "compareAtPrice": 200,
    "description": "Double Lined With A Hairband.",
    "name": "Trey Set",
    "images": [],
    "featuredOrder": 1,
    "stock": 0,
    "image": "images/placeholder-set.svg",
    "sizes": {
      "M": {
        "available": false,
        "stock": 1
      },
      "S": {
        "available": false,
        "stock": 1
      }
    },
    "color": "",
    "available": true,
    "packSize": 1,
    "subtitle": "",
    "price": 170,
    "id": "sets-trey-set",
    "imageKey": "sets-trey-set",
    "twistedImage": ""
  },
  {
    "subtitle": "",
    "packSize": 1,
    "compareAtPrice": 200,
    "images": [],
    "description": "Double Lined structured set with a flat head band.",
    "id": "sets-cheetah-set",
    "color": "",
    "price": 170,
    "image": "images/placeholder-set.svg",
    "stock": 0,
    "category": "sets",
    "sizes": {
      "L": {
        "stock": 0,
        "available": false
      },
      "S": {
        "available": true,
        "stock": 0
      },
      "M": {
        "stock": 0,
        "available": false
      }
    },
    "available": true,
    "featuredOrder": 99,
    "name": "Cheetah Set",
    "imageKey": "sets-cheetah-set",
    "twistedImage": ""
  },
  {
    "category": "ribbed",
    "stock": 10,
    "image": "images/ribbed-placeholder.svg",
    "styles": {
      "flat": {
        "stock": 10,
        "available": false
      },
      "twisted": {
        "available": false,
        "stock": 6
      }
    },
    "twistedImage": "",
    "name": "Purple Ribbed Hairband",
    "available": false,
    "color": "Purple",
    "featuredOrder": 99,
    "price": 10,
    "description": "",
    "compareAtPrice": 15,
    "id": "ribbed-purple-ribbed-hairband",
    "hex": "#8130a6",
    "packSize": 1,
    "subtitle": "Purple",
    "images": [],
    "imageKey": "ribbed-purple-ribbed-hairband"
  },
  {
    "featuredOrder": 99,
    "image": "images/ribbed-placeholder.svg",
    "stock": 3,
    "name": "Dark Brown Ribbed Hairband",
    "hex": "#492222",
    "category": "ribbed",
    "price": 20,
    "color": "Dark Brown",
    "description": "",
    "styles": {
      "flat": {
        "available": true,
        "stock": 3
      },
      "twisted": {
        "available": true,
        "stock": 4
      }
    },
    "id": "ribbed-dark-brown-ribbed-hairband",
    "images": [],
    "twistedImage": "",
    "available": true,
    "subtitle": "Dark Brown",
    "packSize": 1,
    "compareAtPrice": null,
    "imageKey": "ribbed-dark-brown-ribbed-hairband"
  },
  {
    "name": "Lemon Green Ribbed Hairband",
    "twistedImage": "",
    "styles": {
      "twisted": {
        "stock": 0,
        "available": false
      },
      "flat": {
        "stock": 20,
        "available": true
      }
    },
    "available": true,
    "description": "",
    "subtitle": "Lemon Green",
    "packSize": 1,
    "compareAtPrice": null,
    "id": "ribbed-lemon-green-ribbed-hairband",
    "category": "ribbed",
    "stock": 20,
    "image": "images/ribbed-placeholder.svg",
    "price": 20,
    "hex": "#67ff5c",
    "featuredOrder": 99,
    "images": [],
    "color": "Lemon Green",
    "imageKey": "ribbed-lemon-green-ribbed-hairband"
  },
  {
    "featuredOrder": 99,
    "twistedImage": "",
    "hex": "#c1ac8a",
    "compareAtPrice": 20,
    "packSize": 1,
    "subtitle": "Nude",
    "images": [],
    "description": "",
    "id": "ribbed-nude-ribbed-hairband",
    "available": false,
    "category": "ribbed",
    "color": "Nude",
    "styles": {
      "twisted": {
        "stock": 0,
        "available": false
      },
      "flat": {
        "stock": 0,
        "available": false
      }
    },
    "price": 14,
    "image": "images/ribbed-placeholder.svg",
    "stock": 0,
    "name": "Nude Ribbed Hairband",
    "imageKey": "ribbed-nude-ribbed-hairband"
  },
  {
    "category": "sets",
    "fulfilment": {
      "type": "standard",
      "date": ""
    },
    "wholesale": {
      "minQty": 1,
      "tiers": [],
      "enabled": false
    },
    "image": "images/placeholder-set.svg",
    "stock": 0,
    "compareAtPrice": 200,
    "featuredOrder": 99,
    "featuredColor": "Black & White",
    "price": 170,
    "images": [],
    "color": "",
    "id": "sets-black-cheetah-set",
    "description": "",
    "featuredVariantId": "black-and-white",
    "name": "Black Cheetah Set",
    "variants": [
      {
        "sizes": {
          "M": {
            "stock": 1,
            "available": true
          },
          "S": {
            "available": true,
            "stock": 1
          },
          "L": {
            "available": true,
            "stock": 1
          }
        },
        "id": "black-and-white",
        "image": "",
        "color": "Black & White",
        "hex": "#d9d9d9",
        "available": true,
        "images": []
      }
    ],
    "available": true,
    "subtitle": "",
    "packSize": 1,
    "imageKey": "sets-black-cheetah-set",
    "twistedImage": ""
  },
  {
    "subtitle": "Red & White",
    "available": true,
    "hex": "#d91717",
    "id": "ribbed-red-39560",
    "name": "Berry Milk",
    "featuredOrder": 99,
    "color": "Red",
    "styles": {
      "twisted": {
        "stock": 0,
        "available": false
      },
      "flat": {
        "stock": 5,
        "available": true
      }
    },
    "compareAtPrice": null,
    "price": 20,
    "description": "",
    "image": "images/flat-ribbed-burgundy-print.jpeg",
    "stock": 5,
    "category": "ribbed",
    "twistedImage": "",
    "imageKey": "ribbed-red-39560",
    "images": ["images/flat-ribbed-burgundy-print.jpeg"]
  },
  {
    "category": "ribbed",
    "description": "",
    "image": "images/ribbed-placeholder.svg",
    "stock": 0,
    "id": "ribbed-cocoa-68963",
    "price": 20,
    "available": false,
    "styles": {
      "flat": {
        "available": false,
        "stock": 0
      },
      "twisted": {
        "available": false,
        "stock": 0
      }
    },
    "color": "Cocoa",
    "hex": "#562206",
    "featuredOrder": 99,
    "name": "Cocoa Milk",
    "subtitle": "Cocoa & White",
    "compareAtPrice": null,
    "twistedImage": "",
    "imageKey": "ribbed-cocoa-68963",
    "images": []
  },
  {
    "styles": {
      "twisted": {
        "available": true,
        "stock": 10
      },
      "flat": {
        "available": true,
        "stock": 100
      }
    },
    "name": "Lilac Ribbed Hairband",
    "featuredOrder": 99,
    "hex": "#efd4f2",
    "id": "ribbed-lilac-69596",
    "subtitle": "Lilac",
    "available": true,
    "price": 20,
    "description": "",
    "category": "ribbed",
    "color": "Lilac",
    "twistedImage": "images/rtnavy.jpg",
    "stock": 100,
    "image": "images/ribbed-placeholder.svg",
    "compareAtPrice": null,
    "imageKey": "ribbed-lilac-69596",
    "images": []
  },
  {
    "price": 14,
    "twistedImage": "images/rtnoir.jpg",
    "color": "Baby Blue",
    "name": "Baby Blue Ribbed Hairband",
    "id": "ribbed-baby-blue-25734",
    "available": false,
    "styles": {
      "flat": {
        "stock": 0,
        "available": false
      },
      "twisted": {
        "available": false,
        "stock": 2
      }
    },
    "compareAtPrice": 20,
    "image": "images/ribbed-placeholder.svg",
    "stock": 0,
    "subtitle": "Baby Blue",
    "featuredOrder": 99,
    "description": "",
    "category": "ribbed",
    "hex": "#8fe4f5",
    "imageKey": "ribbed-baby-blue-25734",
    "images": []
  },
  {
    "id": "eyelet-hairbands-black-eyelet-hairband",
    "color": "",
    "featuredVariantId": "black",
    "compareAtPrice": null,
    "price": 30,
    "category": "eyelet-hairbands",
    "stock": 0,
    "image": "images/placeholder-ribbed-print.svg",
    "images": [],
    "available": true,
    "fulfilment": {
      "type": "standard",
      "date": ""
    },
    "name": "Black Eyelet Hairband",
    "packSize": 1,
    "subtitle": "",
    "featuredOrder": 99,
    "wholesale": {
      "tiers": [],
      "enabled": false,
      "minQty": 1
    },
    "description": "",
    "featuredColor": "Black",
    "variants": [
      {
        "hex": "#050505",
        "available": true,
        "images": [],
        "id": "black",
        "sizes": {},
        "image": "",
        "color": "Black",
        "stock": 0
      }
    ],
    "imageKey": "eyelet-hairbands-black-eyelet-hairband",
    "twistedImage": ""
  },
  {
    "id": "eyelet-hairbands-brown-eyelet-hairband",
    "fulfilment": {
      "date": "",
      "type": "standard"
    },
    "featuredColor": "Dark Brown",
    "name": "Brown Eyelet Hairband",
    "featuredVariantId": "dark-brown",
    "featuredOrder": 99,
    "wholesale": {
      "enabled": false,
      "tiers": [],
      "minQty": 1
    },
    "category": "eyelet-hairbands",
    "images": [],
    "price": 30,
    "available": true,
    "subtitle": "",
    "packSize": 1,
    "color": "",
    "description": "",
    "variants": [
      {
        "image": "",
        "stock": 0,
        "id": "dark-brown",
        "color": "Dark Brown",
        "sizes": {},
        "available": true,
        "images": [],
        "hex": "#4b3002"
      }
    ],
    "compareAtPrice": null,
    "image": "images/placeholder-ribbed-print.svg",
    "stock": 0,
    "imageKey": "eyelet-hairbands-brown-eyelet-hairband",
    "twistedImage": ""
  },
  {
    "description": "",
    "variants": [
      {
        "id": "lilac",
        "sizes": {},
        "hex": "#e3c9f8",
        "stock": 2,
        "image": "",
        "color": "Lilac",
        "images": [],
        "available": true
      }
    ],
    "available": true,
    "subtitle": "",
    "packSize": 1,
    "stock": 0,
    "image": "images/placeholder-ribbed-print.svg",
    "featuredColor": "Lilac",
    "category": "eyelet-hairbands",
    "wholesale": {
      "tiers": [],
      "enabled": false,
      "minQty": 1
    },
    "color": "",
    "id": "eyelet-hairbands-lilac-eyelet-hairand",
    "compareAtPrice": null,
    "fulfilment": {
      "type": "standard",
      "date": ""
    },
    "price": 30,
    "name": "Lilac Eyelet Hairand",
    "images": [],
    "featuredVariantId": "lilac",
    "featuredOrder": 99,
    "imageKey": "eyelet-hairbands-lilac-eyelet-hairand",
    "twistedImage": ""
  },
  {
    "id": "eyelet-hairbands-white-eyelet-hairband",
    "featuredColor": "White",
    "available": true,
    "color": "",
    "description": "",
    "fulfilment": {
      "date": "",
      "type": "standard"
    },
    "price": 30,
    "category": "eyelet-hairbands",
    "featuredVariantId": "white",
    "image": "images/placeholder-ribbed-print.svg",
    "stock": 0,
    "name": "White Eyelet Hairband",
    "featuredOrder": 99,
    "subtitle": "Smooth",
    "packSize": 1,
    "images": [],
    "wholesale": {
      "minQty": 1,
      "enabled": false,
      "tiers": []
    },
    "compareAtPrice": null,
    "variants": [
      {
        "images": [],
        "id": "white",
        "image": "",
        "stock": 0,
        "color": "White",
        "sizes": {},
        "hex": "#ffffff",
        "available": true
      }
    ],
    "imageKey": "eyelet-hairbands-white-eyelet-hairband",
    "twistedImage": ""
  },
  {
    "color": "",
    "id": "eyelet-hairbands-white-eyelet-hairband-6147",
    "featuredColor": "White",
    "price": 30,
    "description": "",
    "variants": [
      {
        "color": "White",
        "stock": 4,
        "image": "",
        "sizes": {},
        "hex": "#fcfcfc",
        "available": true,
        "id": "white",
        "images": []
      }
    ],
    "compareAtPrice": null,
    "stock": 0,
    "image": "images/placeholder-ribbed-print.svg",
    "featuredVariantId": "white",
    "images": [],
    "subtitle": "Ribbed",
    "packSize": 1,
    "featuredOrder": 99,
    "wholesale": {
      "minQty": 1,
      "enabled": false,
      "tiers": []
    },
    "name": "White Eyelet Hairband Ribbed",
    "available": true,
    "category": "eyelet-hairbands",
    "fulfilment": {
      "type": "standard",
      "date": ""
    },
    "imageKey": "eyelet-hairbands-white-eyelet-hairband-6147",
    "twistedImage": ""
  },
  {
    "category": "eyelet-hairbands",
    "description": "",
    "available": true,
    "fulfilment": {
      "type": "standard",
      "date": ""
    },
    "id": "eyelet-hairbands-flamingo-eyelet",
    "images": [],
    "name": "Flamingo Eyelet Hairband",
    "compareAtPrice": null,
    "color": "",
    "featuredVariantId": "flamingo",
    "price": 30,
    "featuredColor": "Flamingo",
    "variants": [
      {
        "available": true,
        "id": "flamingo",
        "hex": "#ff427b",
        "sizes": {},
        "stock": 2,
        "color": "Flamingo",
        "image": "",
        "images": []
      }
    ],
    "stock": 0,
    "image": "images/placeholder-ribbed-print.svg",
    "featuredOrder": 99,
    "wholesale": {
      "enabled": false,
      "tiers": [],
      "minQty": 1
    },
    "packSize": 1,
    "subtitle": "",
    "imageKey": "eyelet-hairbands-flamingo-eyelet",
    "twistedImage": ""
  },
  {
    "color": "",
    "id": "eyelet-hairbands-purple-eyelet-hairband",
    "category": "eyelet-hairbands",
    "price": 30,
    "featuredVariantId": "purple",
    "stock": 0,
    "image": "images/placeholder-ribbed-print.svg",
    "available": true,
    "name": "Purple Eyelet Hairband",
    "featuredOrder": 99,
    "variants": [
      {
        "sizes": {},
        "image": "",
        "stock": 2,
        "color": "Purple",
        "hex": "#470255",
        "images": [],
        "available": true,
        "id": "purple"
      }
    ],
    "wholesale": {
      "enabled": false,
      "minQty": 1,
      "tiers": []
    },
    "compareAtPrice": null,
    "images": [],
    "fulfilment": {
      "type": "standard",
      "date": ""
    },
    "featuredColor": "Purple",
    "subtitle": "",
    "packSize": 1,
    "description": "",
    "imageKey": "eyelet-hairbands-purple-eyelet-hairband",
    "twistedImage": ""
  },
  {
    "fulfilment": {
      "type": "standard",
      "date": ""
    },
    "description": "",
    "name": "Emerald Green Eyelet Hairband",
    "images": [],
    "image": "images/placeholder-ribbed-print.svg",
    "stock": 0,
    "wholesale": {
      "tiers": [],
      "enabled": false,
      "minQty": 1
    },
    "price": 30,
    "color": "",
    "category": "eyelet-hairbands",
    "featuredColor": "Emerald Green",
    "compareAtPrice": null,
    "subtitle": "",
    "packSize": 1,
    "available": true,
    "variants": [
      {
        "available": true,
        "image": "",
        "stock": 2,
        "color": "Emerald Green",
        "images": [],
        "sizes": {},
        "hex": "#105403",
        "id": "emerald-green"
      }
    ],
    "featuredVariantId": "emerald-green",
    "featuredOrder": 99,
    "id": "eyelet-hairbands-emerald-green-eyelet-hairband",
    "imageKey": "eyelet-hairbands-emerald-green-eyelet-hairband",
    "twistedImage": ""
  },
  {
    "price": 30,
    "variants": [
      {
        "available": true,
        "id": "yellow",
        "image": "",
        "color": "Yellow",
        "stock": 2,
        "sizes": {},
        "images": [],
        "hex": "#fcff38"
      }
    ],
    "featuredVariantId": "yellow",
    "description": "",
    "wholesale": {
      "minQty": 1,
      "enabled": false,
      "tiers": []
    },
    "fulfilment": {
      "type": "standard",
      "date": ""
    },
    "color": "",
    "image": "images/placeholder-ribbed-print.svg",
    "stock": 0,
    "packSize": 1,
    "subtitle": "",
    "images": [],
    "compareAtPrice": null,
    "name": "Yellow Eyelet Hairband",
    "category": "eyelet-hairbands",
    "featuredColor": "Yellow",
    "featuredOrder": 99,
    "id": "eyelet-hairbands-yellow-eyelet-hairband",
    "available": true,
    "imageKey": "eyelet-hairbands-yellow-eyelet-hairband",
    "twistedImage": ""
  },
  {
    "featuredColor": "Caramel",
    "id": "eyelet-hairbands-caramel-eyelet-hairband",
    "subtitle": "",
    "packSize": 1,
    "available": true,
    "featuredVariantId": "caramel",
    "variants": [
      {
        "available": true,
        "color": "Caramel",
        "image": "",
        "stock": 2,
        "id": "caramel",
        "sizes": {},
        "hex": "#cb9501",
        "images": []
      }
    ],
    "featuredOrder": 99,
    "name": "Caramel Eyelet Hairband",
    "image": "images/placeholder-ribbed-print.svg",
    "stock": 0,
    "fulfilment": {
      "type": "standard",
      "date": ""
    },
    "images": [],
    "color": "",
    "wholesale": {
      "tiers": [],
      "enabled": false,
      "minQty": 1
    },
    "compareAtPrice": null,
    "price": 30,
    "description": "",
    "category": "eyelet-hairbands",
    "imageKey": "eyelet-hairbands-caramel-eyelet-hairband",
    "twistedImage": ""
  },
  {
    "featuredOrder": 99,
    "fulfilment": {
      "type": "standard",
      "date": ""
    },
    "compareAtPrice": null,
    "category": "eyelet-hairbands",
    "available": true,
    "featuredColor": "Orange",
    "wholesale": {
      "enabled": false,
      "minQty": 1,
      "tiers": []
    },
    "id": "eyelet-hairbands-orange-eyelet-hairband",
    "packSize": 1,
    "subtitle": "",
    "name": "Orange Eyelet Hairband",
    "images": [],
    "image": "images/placeholder-ribbed-print.svg",
    "stock": 0,
    "price": 30,
    "description": "",
    "variants": [
      {
        "image": "",
        "color": "Orange",
        "stock": 2,
        "sizes": {},
        "available": true,
        "hex": "#e9832f",
        "id": "orange",
        "images": []
      }
    ],
    "color": "",
    "featuredVariantId": "orange",
    "imageKey": "eyelet-hairbands-orange-eyelet-hairband",
    "twistedImage": ""
  },
  {
    "featuredVariantId": "hot-pink",
    "wholesale": {
      "enabled": false,
      "tiers": [],
      "minQty": 1
    },
    "color": "",
    "id": "eyelet-hairbands-hot-pink-eyelet-hairband",
    "fulfilment": {
      "type": "standard",
      "date": ""
    },
    "subtitle": "",
    "packSize": 1,
    "price": 30,
    "variants": [
      {
        "id": "hot-pink",
        "hex": "#ff1a75",
        "sizes": {},
        "images": [],
        "image": "",
        "stock": 2,
        "color": "Hot Pink",
        "available": true
      }
    ],
    "image": "images/placeholder-ribbed-print.svg",
    "stock": 0,
    "images": [],
    "compareAtPrice": null,
    "description": "",
    "featuredOrder": 99,
    "name": "Hot Pink Eyelet Hairband",
    "available": true,
    "category": "eyelet-hairbands",
    "featuredColor": "Hot Pink",
    "imageKey": "eyelet-hairbands-hot-pink-eyelet-hairband",
    "twistedImage": ""
  },
  {
    "packSize": 1,
    "subtitle": "",
    "id": "eyelet-hairbands-burgundy-eyelet-hairband",
    "images": [],
    "compareAtPrice": null,
    "available": true,
    "description": "",
    "variants": [
      {
        "sizes": {},
        "hex": "#720303",
        "stock": 2,
        "color": "Burgundy",
        "image": "",
        "available": true,
        "images": [],
        "id": "burgundy"
      }
    ],
    "fulfilment": {
      "type": "standard",
      "date": ""
    },
    "image": "images/placeholder-ribbed-print.svg",
    "stock": 0,
    "featuredColor": "Burgundy",
    "name": "Burgundy Eyelet Hairband",
    "wholesale": {
      "enabled": false,
      "minQty": 1,
      "tiers": []
    },
    "price": 30,
    "featuredOrder": 99,
    "category": "eyelet-hairbands",
    "color": "",
    "featuredVariantId": "burgundy",
    "imageKey": "eyelet-hairbands-burgundy-eyelet-hairband",
    "twistedImage": ""
  },
  {
    "description": "",
    "id": "eyelet-hairbands-dusty-mauve-eyelet-hairband",
    "available": true,
    "image": "images/placeholder-ribbed-print.svg",
    "stock": 0,
    "packSize": 1,
    "subtitle": "",
    "price": 30,
    "variants": [
      {
        "images": [],
        "id": "dusty-mauve",
        "hex": "#a07ea5",
        "available": true,
        "sizes": {},
        "color": "Dusty Mauve",
        "image": "",
        "stock": 2
      }
    ],
    "compareAtPrice": null,
    "images": [],
    "color": "",
    "featuredOrder": 99,
    "name": "Dusty Mauve Eyelet Hairband",
    "featuredVariantId": "dusty-mauve",
    "fulfilment": {
      "date": "",
      "type": "standard"
    },
    "featuredColor": "Dusty Mauve",
    "wholesale": {
      "minQty": 1,
      "tiers": [],
      "enabled": false
    },
    "category": "eyelet-hairbands",
    "imageKey": "eyelet-hairbands-dusty-mauve-eyelet-hairband",
    "twistedImage": ""
  },
  {
    "fulfilment": {
      "date": "",
      "type": "standard"
    },
    "name": "Burgundy Eyelet Hairband Smooth",
    "category": "eyelet-hairbands",
    "wholesale": {
      "minQty": 1,
      "tiers": [],
      "enabled": false
    },
    "id": "eyelet-hairbands-burgundy-eyelet-hairband-smooth",
    "compareAtPrice": null,
    "images": [],
    "description": "",
    "featuredVariantId": "burgundy",
    "variants": [
      {
        "available": true,
        "id": "burgundy",
        "sizes": {},
        "stock": 3,
        "color": "Burgundy",
        "image": "",
        "images": [],
        "hex": "#710909"
      }
    ],
    "featuredOrder": 99,
    "stock": 0,
    "image": "images/placeholder-ribbed-print.svg",
    "available": true,
    "price": 30,
    "featuredColor": "Burgundy",
    "color": "",
    "subtitle": "Smooth",
    "packSize": 1,
    "imageKey": "eyelet-hairbands-burgundy-eyelet-hairband-smooth",
    "twistedImage": ""
  },
  {
    "subtitle": "Smooth",
    "packSize": 1,
    "featuredOrder": 99,
    "color": "",
    "images": [],
    "compareAtPrice": null,
    "description": "",
    "price": 30,
    "available": true,
    "image": "images/placeholder-ribbed-print.svg",
    "stock": 0,
    "id": "eyelet-hairbands-chocolate-brown-eyelet-hairband",
    "variants": [
      {
        "hex": "#704633",
        "images": [],
        "available": true,
        "sizes": {},
        "id": "chocolate-brown",
        "image": "",
        "color": "Chocolate Brown",
        "stock": 3
      }
    ],
    "name": "Chocolate Brown Eyelet Hairband",
    "featuredColor": "Chocolate Brown",
    "fulfilment": {
      "type": "standard",
      "date": ""
    },
    "featuredVariantId": "chocolate-brown",
    "wholesale": {
      "minQty": 1,
      "enabled": false,
      "tiers": []
    },
    "category": "eyelet-hairbands",
    "imageKey": "eyelet-hairbands-chocolate-brown-eyelet-hairband",
    "twistedImage": ""
  },
  {
    "variants": [
      {
        "available": true,
        "id": "blueblack",
        "hex": "#22133f",
        "images": [],
        "sizes": {},
        "color": "Blueblack",
        "stock": 2,
        "image": ""
      }
    ],
    "wholesale": {
      "minQty": 1,
      "tiers": [],
      "enabled": false
    },
    "featuredVariantId": "blueblack",
    "description": "",
    "name": "Blueblack Eyelet Hairband",
    "packSize": 1,
    "subtitle": "",
    "color": "",
    "price": 30,
    "category": "eyelet-hairbands",
    "featuredColor": "Blueblack",
    "image": "images/placeholder-ribbed-print.svg",
    "stock": 0,
    "featuredOrder": 99,
    "fulfilment": {
      "date": "",
      "type": "standard"
    },
    "id": "eyelet-hairbands-blueblack-eyelet-hairband",
    "images": [],
    "available": true,
    "compareAtPrice": null,
    "imageKey": "eyelet-hairbands-blueblack-eyelet-hairband",
    "twistedImage": ""
  },
  {
    "packSize": 1,
    "subtitle": "Smooth",
    "available": true,
    "images": [],
    "image": "images/placeholder-ribbed-print.svg",
    "stock": 0,
    "description": "",
    "variants": [
      {
        "hex": "#62c6da",
        "sizes": {},
        "stock": 3,
        "color": "Babyblue",
        "image": "",
        "id": "babyblue",
        "available": true,
        "images": []
      }
    ],
    "price": 30,
    "color": "",
    "featuredVariantId": "babyblue",
    "name": "Babyblue Eyelet Hairband",
    "featuredOrder": 99,
    "compareAtPrice": null,
    "fulfilment": {
      "date": "",
      "type": "standard"
    },
    "id": "eyelet-hairbands-babyblue-eyelet-hairband",
    "wholesale": {
      "enabled": false,
      "minQty": 1,
      "tiers": []
    },
    "featuredColor": "Babyblue",
    "category": "eyelet-hairbands",
    "imageKey": "eyelet-hairbands-babyblue-eyelet-hairband",
    "twistedImage": ""
  },
  {
    "id": "dresses-ribbed-tube-maxi",
    "category": "dresses",
    "name": "Ribbed Tube Maxi",
    "subtitle": "The sculpted ribbed essential",
    "description": "Soft ribbed cotton texture. Made to fit and snatch.",
    "price": 135,
    "compareAtPrice": null,
    "available": true,
    "stock": 0,
    "packSize": 1,
    "featuredOrder": 1,
    "homeFeatured": true,
    "featuredVariantId": "pink",
    "featuredColor": "Pink",
    "image": "images/ribbed-tube-maxi-pink.jpeg",
    "images": [],
    "quantityOffers": [
      {
        "qty": 3,
        "totalPrice": 380,
        "label": "3 for GHS 380"
      }
    ],
    "variants": [
      {
        "id": "pink",
        "color": "Pink",
        "hex": "#ed4ca5",
        "image": "images/ribbed-tube-maxi-pink.jpeg",
        "images": [
          "images/ribbed-tube-maxi-pink.jpeg"
        ],
        "sizes": {
          "6": {
            "stock": 5,
            "available": true
          },
          "8": {
            "stock": 5,
            "available": true
          },
          "10": {
            "stock": 5,
            "available": true
          },
          "12": {
            "stock": 5,
            "available": true
          },
          "14": {
            "stock": 5,
            "available": true
          },
          "16": {
            "stock": 5,
            "available": true
          }
        },
        "stock": 0,
        "available": true,
        "featuredOrder": 1
      },
      {
        "id": "black",
        "color": "Black",
        "hex": "#171717",
        "image": "images/ribbed-tube-maxi-black.jpeg",
        "images": [
          "images/ribbed-tube-maxi-black.jpeg"
        ],
        "sizes": {
          "6": {
            "stock": 5,
            "available": true
          },
          "8": {
            "stock": 5,
            "available": true
          },
          "10": {
            "stock": 5,
            "available": true
          },
          "12": {
            "stock": 5,
            "available": true
          },
          "14": {
            "stock": 5,
            "available": true
          },
          "16": {
            "stock": 5,
            "available": true
          }
        },
        "stock": 0,
        "available": true,
        "featuredOrder": 1
      },
      {
        "id": "purple",
        "color": "Purple",
        "hex": "#9e79c8",
        "image": "images/ribbed-tube-maxi-purple.jpeg",
        "images": [
          "images/ribbed-tube-maxi-purple.jpeg"
        ],
        "sizes": {
          "6": {
            "stock": 5,
            "available": true
          },
          "8": {
            "stock": 5,
            "available": true
          },
          "10": {
            "stock": 5,
            "available": true
          },
          "12": {
            "stock": 5,
            "available": true
          },
          "14": {
            "stock": 5,
            "available": true
          },
          "16": {
            "stock": 5,
            "available": true
          }
        },
        "stock": 0,
        "available": true,
        "featuredOrder": 1
      }
    ]
  },
  {
    "id": "dresses-fitted-maxi",
    "category": "dresses",
    "name": "Fitted Maxi Dress",
    "subtitle": "A clean, close-fit silhouette",
    "description": "A fitted maxi dress with a smooth, body-skimming silhouette. Available in plain colours and an olive-and-pink stripe statement colourway.",
    "price": 200,
    "compareAtPrice": null,
    "available": true,
    "stock": 0,
    "packSize": 1,
    "featuredOrder": 2,
    "homeFeatured": true,
    "featuredVariantId": "olive-pink-stripes",
    "featuredColor": "Olive & Pink Stripes",
    "image": "images/fitted-maxi-dress-olive-pink-stripes.jpeg",
    "images": [],
    "variants": [
      {
        "id": "olive-pink-stripes",
        "color": "Olive & Pink Stripes",
        "hex": "#89966e",
        "image": "images/fitted-maxi-dress-olive-pink-stripes.jpeg",
        "images": [
          "images/fitted-maxi-dress-olive-pink-stripes.jpeg"
        ],
        "sizes": {
          "6": {
            "stock": 5,
            "available": true
          },
          "8": {
            "stock": 5,
            "available": true
          },
          "10": {
            "stock": 5,
            "available": true
          },
          "12": {
            "stock": 5,
            "available": true
          },
          "14": {
            "stock": 5,
            "available": true
          },
          "16": {
            "stock": 5,
            "available": true
          }
        },
        "stock": 0,
        "available": true,
        "featuredOrder": 1,
        "swatch": "linear-gradient(135deg, #89966e 0 50%, #ed9eb2 50% 100%)",
        "price": 230
      },
      {
        "id": "mint-green",
        "color": "Mint Green",
        "hex": "#7dcdb1",
        "image": "images/fitted-maxi-dress-mint-green.jpeg",
        "images": [
          "images/fitted-maxi-dress-mint-green.jpeg"
        ],
        "sizes": {
          "6": {
            "stock": 5,
            "available": true
          },
          "8": {
            "stock": 5,
            "available": true
          },
          "10": {
            "stock": 5,
            "available": true
          },
          "12": {
            "stock": 5,
            "available": true
          },
          "14": {
            "stock": 5,
            "available": true
          },
          "16": {
            "stock": 5,
            "available": true
          }
        },
        "stock": 0,
        "available": true,
        "featuredOrder": 1
      },
      {
        "id": "black",
        "color": "Black",
        "hex": "#171717",
        "image": "images/fitted-maxi-dress-black.jpeg",
        "images": [
          "images/fitted-maxi-dress-black.jpeg"
        ],
        "sizes": {
          "6": {
            "stock": 5,
            "available": true
          },
          "8": {
            "stock": 5,
            "available": true
          },
          "10": {
            "stock": 5,
            "available": true
          },
          "12": {
            "stock": 5,
            "available": true
          },
          "14": {
            "stock": 5,
            "available": true
          },
          "16": {
            "stock": 5,
            "available": true
          }
        },
        "stock": 0,
        "available": true,
        "featuredOrder": 1
      },
      {
        "id": "pink",
        "color": "Pink",
        "hex": "#e75b91",
        "image": "images/fitted-maxi-dress-pink.jpeg",
        "images": [
          "images/fitted-maxi-dress-pink.jpeg"
        ],
        "sizes": {
          "6": {
            "stock": 5,
            "available": true
          },
          "8": {
            "stock": 5,
            "available": true
          },
          "10": {
            "stock": 5,
            "available": true
          },
          "12": {
            "stock": 5,
            "available": true
          },
          "14": {
            "stock": 5,
            "available": true
          },
          "16": {
            "stock": 5,
            "available": true
          }
        },
        "stock": 0,
        "available": true,
        "featuredOrder": 1
      }
    ]
  },
  {
    "id": "sets-basic-lounge-set",
    "category": "sets",
    "name": "Basic Lounge Set",
    "subtitle": "The off-duty two-piece",
    "description": "An easy, coordinated lounge set made for relaxed everyday dressing.",
    "price": 200,
    "compareAtPrice": null,
    "available": true,
    "stock": 0,
    "packSize": 1,
    "featuredOrder": 3,
    "homeFeatured": true,
    "featuredVariantId": "brown",
    "featuredColor": "Brown",
    "image": "images/basic-lounge-set-brown.jpeg",
    "images": [],
    "variants": [
      {
        "id": "brown",
        "color": "Brown",
        "hex": "#795039",
        "image": "images/basic-lounge-set-brown.jpeg",
        "images": [
          "images/basic-lounge-set-brown.jpeg"
        ],
        "sizes": {
          "6": {
            "stock": 3,
            "available": true
          },
          "8": {
            "stock": 3,
            "available": true
          },
          "10": {
            "stock": 3,
            "available": true
          },
          "12": {
            "stock": 3,
            "available": true
          },
          "14": {
            "stock": 3,
            "available": true
          },
          "16": {
            "stock": 3,
            "available": true
          }
        },
        "stock": 0,
        "available": true,
        "featuredOrder": 1
      },
      {
        "id": "black",
        "color": "Black",
        "hex": "#171717",
        "image": "images/basic-lounge-set-black.jpeg",
        "images": [
          "images/basic-lounge-set-black.jpeg"
        ],
        "sizes": {
          "6": {
            "stock": 3,
            "available": true
          },
          "8": {
            "stock": 3,
            "available": true
          },
          "10": {
            "stock": 3,
            "available": true
          },
          "12": {
            "stock": 3,
            "available": true
          },
          "14": {
            "stock": 3,
            "available": true
          },
          "16": {
            "stock": 3,
            "available": true
          }
        },
        "stock": 0,
        "available": true,
        "featuredOrder": 1
      }
    ]
  },
  {
    "id": "dresses-thin-strap-maxi",
    "category": "dresses",
    "name": "Thin Strap Maxi Dress",
    "subtitle": "Minimal lines. Maximum impact.",
    "description": "A sleek thin-strap maxi dress with a clean, flattering silhouette.",
    "price": 205,
    "compareAtPrice": null,
    "available": true,
    "stock": 0,
    "packSize": 1,
    "featuredOrder": 4,
    "homeFeatured": true,
    "featuredVariantId": "burgundy",
    "featuredColor": "Burgundy",
    "image": "images/thin-strap-maxi-dress-burgundy.jpeg",
    "images": [],
    "variants": [
      {
        "id": "burgundy",
        "color": "Burgundy",
        "hex": "#6f243d",
        "image": "images/thin-strap-maxi-dress-burgundy.jpeg",
        "images": [
          "images/thin-strap-maxi-dress-burgundy.jpeg"
        ],
        "sizes": {
          "6": {
            "stock": 5,
            "available": true
          },
          "8": {
            "stock": 5,
            "available": true
          },
          "10": {
            "stock": 5,
            "available": true
          },
          "12": {
            "stock": 5,
            "available": true
          },
          "14": {
            "stock": 5,
            "available": true
          },
          "16": {
            "stock": 5,
            "available": true
          }
        },
        "stock": 0,
        "available": true,
        "featuredOrder": 1
      },
      {
        "id": "black",
        "color": "Black",
        "hex": "#171717",
        "image": "images/thin-strap-maxi-dress-black.jpeg",
        "images": [
          "images/thin-strap-maxi-dress-black.jpeg"
        ],
        "sizes": {
          "6": {
            "stock": 5,
            "available": true
          },
          "8": {
            "stock": 5,
            "available": true
          },
          "10": {
            "stock": 5,
            "available": true
          },
          "12": {
            "stock": 5,
            "available": true
          },
          "14": {
            "stock": 5,
            "available": true
          },
          "16": {
            "stock": 5,
            "available": true
          }
        },
        "stock": 0,
        "available": true,
        "featuredOrder": 1
      },
      {
        "id": "brown",
        "color": "Brown",
        "hex": "#795039",
        "image": "images/thin-strap-maxi-dress-brown.jpeg",
        "images": [
          "images/thin-strap-maxi-dress-brown.jpeg"
        ],
        "sizes": {
          "6": {
            "stock": 5,
            "available": true
          },
          "8": {
            "stock": 5,
            "available": true
          },
          "10": {
            "stock": 5,
            "available": true
          },
          "12": {
            "stock": 5,
            "available": true
          },
          "14": {
            "stock": 5,
            "available": true
          },
          "16": {
            "stock": 5,
            "available": true
          }
        },
        "stock": 0,
        "available": true,
        "featuredOrder": 1
      }
    ]
  },
  {
    "id": "tops-tank-tops",
    "category": "tops",
    "name": "Tank Tops",
    "subtitle": "The everyday stripe tank",
    "description": "A fitted striped tank top with a close, flattering silhouette. Choose your preferred colour combination.",
    "price": 55,
    "compareAtPrice": null,
    "available": true,
    "stock": 0,
    "packSize": 1,
    "featuredOrder": 1,
    "homeFeatured": false,
    "featuredVariantId": "lilac-lime-coral",
    "featuredColor": "Lilac, Lime & Coral",
    "image": "images/tank-top-lilac-lime-coral.jpeg",
    "images": [],
    "wholesale": {
      "enabled": true,
      "minQty": 10,
      "tiers": [
        {
          "minQty": 10,
          "price": 50
        },
        {
          "minQty": 20,
          "price": 45
        },
        {
          "minQty": 30,
          "price": 40
        }
      ]
    },
    "fulfilment": {
      "type": "standard",
      "date": ""
    },
    "variants": [
      {
        "id": "lilac-lime-coral",
        "color": "Lilac, Lime & Coral",
        "hex": "#9c78be",
        "swatch": "linear-gradient(135deg, #9c78be 0 43%, #b6df4c 43% 72%, #eb8b80 72% 100%)",
        "image": "images/tank-top-lilac-lime-coral.jpeg",
        "images": [
          "images/tank-top-lilac-lime-coral.jpeg"
        ],
        "stock": 0,
        "available": true,
        "sizes": {}
      },
      {
        "id": "coral-grey",
        "color": "Coral & Grey",
        "hex": "#e98f91",
        "swatch": "linear-gradient(135deg, #e98f91 0 52%, #9b9c9d 52% 100%)",
        "image": "images/tank-top-coral-grey.jpeg",
        "images": [
          "images/tank-top-coral-grey.jpeg"
        ],
        "stock": 0,
        "available": true,
        "sizes": {}
      },
      {
        "id": "navy-coral-cream",
        "color": "Navy, Coral & Cream",
        "hex": "#20394f",
        "swatch": "linear-gradient(135deg, #20394f 0 43%, #e68f91 43% 72%, #f2e8d5 72% 100%)",
        "image": "images/tank-top-navy-coral-cream.jpeg",
        "images": [
          "images/tank-top-navy-coral-cream.jpeg"
        ],
        "stock": 0,
        "available": true,
        "sizes": {}
      },
      {
        "id": "navy-lilac-mint",
        "color": "Navy, Lilac & Mint",
        "hex": "#1d2c43",
        "swatch": "linear-gradient(135deg, #1d2c43 0 43%, #a88bd2 43% 67%, #a8e1c4 67% 86%, #d3df74 86% 100%)",
        "image": "images/tank-top-navy-lilac-mint.jpeg",
        "images": [
          "images/tank-top-navy-lilac-mint.jpeg"
        ],
        "stock": 0,
        "available": true,
        "sizes": {}
      }
    ]
  }
];
window.BF_CATALOG_DEFAULTS = BF_CATALOG_DEFAULTS;

window.BF_CATEGORY_DEFAULTS = [
  {
    "visible": true,
    "url": "smooth.html",
    "id": "smooth",
    "description": "Flat and Twisted smooth hairbands.",
    "image": "images/flat.jpg",
    "sortOrder": 1,
    "name": "Smooth",
    "eyebrow": "Hairbands",
    "system": true
  },
  {
    "eyebrow": "Hairbands",
    "description": "Ribbed hairbands in colours, prints, Flat and Twisted styles.",
    "id": "ribbed",
    "name": "Ribbed",
    "url": "ribbed.html",
    "visible": true,
    "sortOrder": 2,
    "image": "images/IMG_3249.jpeg",
    "system": true
  },
  {
    "eyebrow": "Basics",
    "id": "tops",
    "sortOrder": 3,
    "name": "Tops",
    "image": "images/second-skin-tee.jpg",
    "url": "tops.html",
    "visible": true,
    "description": "Band Factory everyday tops.",
    "system": true
  },
  {
    "visible": true,
    "name": "Sets",
    "image": "images/second-skin-long-sleeve.jpg",
    "description": "Coordinated Band Factory sets.",
    "url": "sets.html",
    "id": "sets",
    "sortOrder": 4,
    "eyebrow": "Basics",
    "system": true
  },
  {
    "visible": true,
    "name": "Dresses",
    "image": "images/fitted-maxi-dress-olive-pink-stripes.jpeg",
    "description": "Statement maxis, flattering fits and effortless silhouettes.",
    "url": "collection.html?category=dresses",
    "id": "dresses",
    "sortOrder": 5,
    "eyebrow": "The dress edit",
    "system": true
  },
  {
    "name": "Buttoms",
    "description": "",
    "image": "images/placeholder-fashion.svg",
    "eyebrow": "Collection",
    "id": "buttoms",
    "system": false,
    "visible": true,
    "sortOrder": 6
  },
  {
    "eyebrow": "Collection",
    "name": "Eyelet Hairbands",
    "visible": true,
    "image": "images/placeholder-ribbed-print.svg",
    "id": "eyelet-hairbands",
    "description": "",
    "sortOrder": 7,
    "system": false
  }
];

// Pre-order apparel always exposes the full standard size range.
// These sizes are virtual storefront options and do not represent current stock.
const BF_PREORDER_SIZES=['2XS','XS','S','M','L','XL','2XL'];
window.BF_PREORDER_SIZES=BF_PREORDER_SIZES;

function bfSafeVariantId(value){return String(value||'').trim().toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,80);}
function bfNormaliseVariant(v,index=0){
  const source=v&&typeof v==='object'?v:{};
  const color=String(source.color||source.name||`Colour ${index+1}`).trim();
  const id=bfSafeVariantId(source.id||color)||`variant-${index+1}`;
  const rawSizes=source.sizes&&typeof source.sizes==='object'?source.sizes:{};
  const sizes={};
  Object.entries(rawSizes).forEach(([size,d])=>{const key=String(size||'').trim();if(key)sizes[key]={stock:Math.max(0,Number(d?.stock||0)),available:d?.available!==false};});
  const images=Array.isArray(source.images)?source.images.filter(Boolean):[];
  const image=source.image||images[0]||'';
  const hex=String(source.hex||source.colorHex||'').trim();
  const rawSwatch=String(source.swatch||hex||'#d9d9d9').trim();
  const safeSwatch=/^#[0-9a-f]{3,8}$/i.test(rawSwatch)||/^linear-gradient\(135deg,\s*#[0-9a-f]{3,8}\s+0\s+50%,\s*#[0-9a-f]{3,8}\s+50%\s+100%\)$/i.test(rawSwatch)?rawSwatch:(hex||'#d9d9d9');
  return {id,color,hex,swatch:safeSwatch,image,images,sizes,stock:Math.max(0,Number(source.stock??0)),available:source.available!==false,price:source.price==null||source.price===''?null:Math.max(0,Number(source.price)),compareAtPrice:source.compareAtPrice==null||source.compareAtPrice===''?null:Math.max(0,Number(source.compareAtPrice)),featuredOrder:Number(source.featuredOrder||index+1)};
}
function bfVariantSource(item){return Array.isArray(item?.variants)?item.variants.map(bfNormaliseVariant).filter(Boolean):[];}

function bfIsCloudinaryAsset(value){return typeof value==='string'&&/res\.cloudinary\.com/i.test(value);}
function bfCategoryPlaceholder(category){
  return ({ribbed:'images/ribbed-placeholder.svg',tops:'images/placeholder-top.svg',sets:'images/placeholder-set.svg',buttoms:'images/placeholder-fashion.svg','eyelet-hairbands':'images/placeholder-ribbed-print.svg',smooth:'images/placeholder-product.svg'})[category]||'images/placeholder-product.svg';
}
function bfLocalProductImage(item){
  const mapped=window.BF_IMAGE?.(item?.imageKey||item?.id,bfCategoryPlaceholder(item?.category));
  return mapped||bfCategoryPlaceholder(item?.category);
}
function bfAllowedCatalogImage(value){
  const url=String(value||'').trim();
  if(!url)return '';
  // Keep Store Editor Cloudinary uploads visible after a storefront refresh.
  if(/^https:\/\/res\.cloudinary\.com\/[a-z0-9_-]+\/image\/upload\//i.test(url))return url;
  // The repo's own image paths are safe to keep as well.
  if(/^(?:\.\.\/|\.\/)?images\/[a-z0-9_./-]+(?:\?[a-z0-9_=&.-]*)?$/i.test(url))return url;
  return '';
}
function bfSanitiseCatalogItem(item){
  const fallback=bfLocalProductImage(item);
  item.image=bfAllowedCatalogImage(item.image)||fallback;
  item.images=(Array.isArray(item.images)?item.images:[]).map(bfAllowedCatalogImage).filter(Boolean);
  item.twistedImage=bfAllowedCatalogImage(item.twistedImage)||'';
  if(Array.isArray(item.variants))item.variants=item.variants.map(v=>({...v,image:bfAllowedCatalogImage(v?.image)||'',images:(Array.isArray(v?.images)?v.images:[]).map(bfAllowedCatalogImage).filter(Boolean)}));
  return item;
}
function bfSanitiseCategory(category){
  category.image=bfAllowedCatalogImage(category.image)||bfCategoryPlaceholder(category.id);
  return category;
}

window.BF_LOCAL_CATALOG_IMAGE_OVERRIDES = {
  "ribbed-purple-ribbed-hairband": {
    "image": "images/flat-ribbed-purple.jpeg",
    "twistedImage": "images/twisted-ribbed-purple.jpeg"
  },
  "ribbed-cherry-milk": {
    "image": "images/flat-ribbed-hot-pink-print.jpeg",
    "twistedImage": "images/twisted-ribbed-cherry-print.jpeg",
    "forceStorefront": true
  },
  "ribbed-burgundy": {
    "image": "images/rburgundy.jpg",
    "forceStorefront": true
  },
  "ribbed-hot-pink": {
    "image": "images/rhpink.jpg",
    "forceStorefront": true
  },
  "ribbed-red-39560": {
    "image": "images/flat-ribbed-burgundy-print.jpeg",
    "forceStorefront": true
  },
  "ribbed-lemon-green-ribbed-hairband": {
    "image": "images/flat-ribbed-lemon-green.jpeg",
    "twistedImage": "images/twisted-ribbed-lemon-green.jpeg"
  },
  "ribbed-dark-brown-ribbed-hairband": {
    "image": "images/flat-ribbed-dark-brown.jpeg",
    "twistedImage": "images/twisted-ribbed-dark-brown.jpeg"
  },
  "ribbed-lilac-69596": {
    "image": "images/flat-ribbed-lilac.jpeg",
    "twistedImage": "images/twisted-ribbed-lilac.jpeg"
  },
  "ribbed-coal-milk": {
    "image": "images/flat-ribbed-coal-milk.jpeg",
    "twistedImage": "images/twisted-ribbed-sample.jpeg"
  },
  "ribbed-noir-gold": {
    "image": "images/flat-ribbed-noir-gold.jpeg",
    "twistedImage": "images/twisted-ribbed-noir-gold.jpeg"
  },
  "ribbed-nude-ribbed-hairband": {
    "image": "images/flat-ribbed-nude.jpeg",
    "twistedImage": "images/twisted-ribbed-nude.jpeg"
  },
  "ribbed-baby-blue-25734": {
    "image": "images/flat-ribbed-sample.jpeg",
    "twistedImage": "images/twisted-ribbed-baby-blue.jpeg"
  },
  "eyelet-hairbands-black-eyelet-hairband": {
    "image": "images/eyelet-black.jpeg"
  },
  "eyelet-hairbands-brown-eyelet-hairband": {
    "image": "images/eyelet-dark-brown.jpeg"
  },
  "eyelet-hairbands-chocolate-brown-eyelet-hairband": {
    "image": "images/eyelet-dark-brown.jpeg"
  },
  "eyelet-hairbands-lilac-eyelet-hairand": {
    "image": "images/eyelet-lilac.jpeg"
  },
  "eyelet-hairbands-white-eyelet-hairband": {
    "image": "images/eyelet-white.jpeg"
  },
  "eyelet-hairbands-white-eyelet-hairband-6147": {
    "image": "images/eyelet-white.jpeg"
  },
  "eyelet-hairbands-flamingo-eyelet": {
    "image": "images/eyelet-hot-pink.jpeg"
  },
  "eyelet-hairbands-hot-pink-eyelet-hairband": {
    "image": "images/eyelet-hot-pink.jpeg"
  },
  "eyelet-hairbands-purple-eyelet-hairband": {
    "image": "images/eyelet-purple.jpeg"
  },
  "eyelet-hairbands-yellow-eyelet-hairband": {
    "image": "images/eyelet-yellow.jpeg"
  },
  "eyelet-hairbands-caramel-eyelet-hairband": {
    "image": "images/eyelet-caramel.jpeg"
  },
  "eyelet-hairbands-orange-eyelet-hairband": {
    "image": "images/eyelet-orange.jpeg"
  },
  "eyelet-hairbands-burgundy-eyelet-hairband": {
    "image": "images/eyelet-burgundy.jpeg"
  },
  "eyelet-hairbands-burgundy-eyelet-hairband-smooth": {
    "image": "images/eyelet-burgundy.jpeg"
  },
  "eyelet-hairbands-blueblack-eyelet-hairband": {
    "image": "images/eyelet-blue-black.jpeg"
  },
  "eyelet-hairbands-babyblue-eyelet-hairband": {
    "image": "images/eyelet-baby-blue.jpeg"
  }
};

window.BFApplyLocalCatalogImageOverrides = function(items, {forceStorefront = false} = {}){
  const isAdminUpload = value => /^https:\/\/res\.cloudinary\.com\//i.test(String(value||''));
  for(const item of (Array.isArray(items)?items:[])){
    const local = window.BF_LOCAL_CATALOG_IMAGE_OVERRIDES?.[item?.id];
    if(!local) continue;
    // These four ribbed colour assignments were identified as mismatched. Apply
    // their corrected local photos on the storefront even when an older Cloudinary
    // image is still present, while leaving Admin Studio uploads untouched.
    const force = forceStorefront && local.forceStorefront === true;
    const useLocalAsset = (current, replacement) => Boolean(replacement) && (force || !isAdminUpload(current));
    if(useLocalAsset(item.image,local.image)) item.image = local.image;
    if(useLocalAsset(item.twistedImage,local.twistedImage)) item.twistedImage = local.twistedImage;
    if(local.image && force){
      // Do not let a stale, wrongly assigned upload reappear in the storefront gallery.
      item.images=[local.image];
    }else if(local.image && !isAdminUpload(item.images?.[0])){
      const uploaded=(Array.isArray(item.images)?item.images:[]).filter(isAdminUpload);
      item.images=[local.image,...uploaded.filter(url=>url!==local.image)];
    }
    if(Array.isArray(item.variants)){
      item.variants = item.variants.map(variant=>{
        const image = local.variantImages?.[variant.id] || local.image;
        if(!image) return variant;
        const next = {...variant};
        if(useLocalAsset(next.image,image)) next.image = image;
        if(force){
          next.images=[next.image||image];
        }else{
          const uploaded=(Array.isArray(next.images)?next.images:[]).filter(isAdminUpload);
          next.images=[next.image||image,...uploaded.filter(url=>url!==(next.image||image))];
        }
        return next;
      });
    }
  }
  return items;
};
window.BFCatalog = {
  async load(){
    let saved={};
    try{ saved=await BFStore.getDoc('products/catalog',{}); }catch(e){ console.warn(e); }
    const byId=Object.fromEntries((saved.items||[]).map(x=>[x.id,x]));
    const items=BF_CATALOG_DEFAULTS.map(x=>({...x,...(byId[x.id]||{}),id:x.id,imageKey:x.imageKey}));window.BFApplyLocalCatalogImageOverrides?.(items,{forceStorefront:true});
    for(const item of items){
      if(item.id==='ribbed-olive'){ item.name='Chartreuse Ribbed Hairband'; item.subtitle='Chartreuse'; item.color='Chartreuse'; item.description='Classic ribbed hairband in chartreuse.'; item.imageKey='ribbed-olive'; }
      if(item.id==='ribbed-teal'){ item.name='Green Ribbed Hairband'; item.subtitle='Green'; item.color='Green'; item.description='Classic ribbed hairband in green.'; item.imageKey='ribbed-teal'; }
      if(item.id==='ribbed-new-teal'){ item.name='Teal Ribbed Hairband'; item.subtitle='Teal'; item.color='Teal'; item.description='Classic ribbed hairband in teal.'; item.imageKey='ribbed-new-teal'; }
      if(item.id==='ribbed-royal-blue'){ item.name='Royal Blue Ribbed Hairband'; item.subtitle='Royal Blue'; item.color='Royal Blue'; item.description='Classic ribbed hairband in royal blue.'; item.imageKey='ribbed-royal-blue'; }
      if(item.id==='ribbed-mustard'){ item.name='Caramel Ribbed Hairband'; item.subtitle='Caramel'; item.color='Caramel'; item.description='Classic ribbed hairband in caramel.'; item.imageKey='ribbed-mustard'; }
      if(item.id==='second-skin-long-sleeve') item.category='tops';
      if(item.id==='second-set'){ item.name='Second Skin Set'; item.category='sets'; item.subtitle='White set + hairband'; item.description='A clean white coordinated set with a fitted long sleeve top, matching bottoms and a matching hairband. The set includes everything shown in the product image except the socks.'; }
    }
    for(const x of (saved.items||[])) if(!items.some(i=>i.id===x.id)) items.push(x);
    items.forEach(bfSanitiseCatalogItem);
    for(const item of items.filter(x=>x.category==='ribbed')){
      const legacy={stock:Number(item.stock??0),available:item.available!==false};
      item.styles=item.styles||{};
      item.styles.flat={...legacy,...(item.styles.flat||{})};
      item.styles.twisted={stock:0,available:false,...(item.styles.twisted||{})};
      item.stock=Number(item.styles.flat.stock??0);
      const flatLive=item.styles.flat.available!==false&&Number(item.styles.flat.stock||0)>0;
      const twistedLive=item.styles.twisted.available!==false&&Number(item.styles.twisted.stock||0)>0;
      item.available=item.manualOutOfStock===true?false:(flatLive||twistedLive);
    }
    return items.filter(x=>x.deleted!==true&&x.storefrontVisible!==false);
  },
  image(item,style='flat',variantId=''){
    const variant=variantId?this.variant(item,variantId):null;
    if(variant?.image)return variant.image;
    if(item?.category==='ribbed'&&style==='twisted')return item?.twistedImage||(window.BF_RIBBED_TWISTED_IMAGE?BF_RIBBED_TWISTED_IMAGE(item?.twistedImageKey||item?.imageKey||item?.id):'images/ribbed-placeholder.svg');
    return item?.image||BF_IMAGE(item?.imageKey||item?.id);
  },
  fallbackImage(item,allItems=[],categories=[]){
    const direct=item?.image||this.image(item,'flat',item?.variantId||'');
    if(direct&&direct!=='images/placeholder-product.svg')return direct;
    const siblings=(allItems||[]).filter(x=>x&&x.category===item?.category&&x.id!==item?.id&&x.deleted!==true);
    for(const sibling of siblings){const v=this.variants(sibling)[0];const img=v?.image||sibling.image||this.image(sibling);if(img&&img!=='images/placeholder-product.svg')return img;}
    const category=(categories||[]).find(c=>c.id===item?.category);
    return category?.image||'images/placeholder-product.svg';
  },
  variants(item){return bfVariantSource(item);},
  hasVariants(item){return this.variants(item).length>0;},
  featuredVariant(item={}){
    const list=this.variants(item);
    if(!list.length)return null;
    const wanted=String(item?.featuredVariantId||item?.featuredColour||item?.featuredColor||'').trim().toLowerCase();
    return list.find(v=>String(v.id||'').toLowerCase()===wanted || String(v.color||'').toLowerCase()===wanted || bfSafeVariantId(v.color)===wanted) || list[0];
  },
  storefrontImage(item={},allItems=[],categories=[]){
    const v=this.featuredVariant(item);
    const direct=v?.image||item?.image||'';
    if(direct&&direct!=='images/placeholder-product.svg')return direct;
    return this.fallbackImage(item,allItems,categories);
  },
  variant(item,styleOrId='flat'){
    if(Array.isArray(item?.variants)){
      const wanted=String(styleOrId||'').trim();
      const found=item.variants.map(bfNormaliseVariant).find(v=>v.id===wanted||v.color===wanted||bfSafeVariantId(v.color)===wanted);
      return found||bfNormaliseVariant(item.variants[0]||{},0)||{};
    }
    if(item?.category!=='ribbed')return item||{};
    const clean=styleOrId==='twisted'?'twisted':'flat';
    return item?.styles?.[clean]||(clean==='flat'?{stock:Number(item?.stock??0),available:item?.available!==false}:{stock:0,available:false});
  },
  variantView(item,variantId=''){
    if(!this.hasVariants(item))return {...item,masterProductId:item?.masterProductId||item?.id,variantId:item?.variantId||''};
    const v=this.variant(item,variantId),sizes=Object.fromEntries(this.sizeEntries(item,v.id));
    return {...item,masterProductId:item.id,variantId:v.id,color:v.color||item.color||'',subtitle:v.color||item.subtitle||'',image:v.image||item.image||'',images:v.images||item.images||[],sizes,available:item.available!==false&&v.available!==false,variantName:v.color||'',stock:v.stock};
  },
  expandVariants(items=[]){
    const out=[];
    for(const item of items){const vars=this.variants(item);if(!vars.length)out.push({...item,masterProductId:item.id,variantId:''});else vars.forEach(v=>out.push(this.variantView(item,v.id)));}
    return out;
  },
  price(item,settings={},variantId=''){const ribbedDefault=Number(settings.ribbedPrice||settings.retailPrice||10),variant=variantId&&this.hasVariants(item)?this.variant(item,variantId):null,raw=variant?.price??item?.price;return Number(raw ?? (item?.category==='ribbed'?ribbedDefault:0) ?? 0);},
  compareAtPrice(item,settings={},variantId=''){const current=this.price(item,settings,variantId),variant=variantId&&this.hasVariants(item)?this.variant(item,variantId):null,fallback=item?.category==='ribbed'?settings.ribbedCompareAtPrice:null,raw=variant?.compareAtPrice??item?.compareAtPrice??fallback,old=Number(raw||0);return old>current?old:0;},
  quantityTotalPrice(item,qty=1,variantId=''){const count=Math.max(1,Math.floor(Number(qty||1))),unit=this.price(item,{},variantId),offers=(Array.isArray(item?.quantityOffers)?item.quantityOffers:[]).filter(o=>Number(o?.qty)>=2&&Number(o?.totalPrice)>0).sort((a,b)=>Number(a.qty)-Number(b.qty));if(!offers.length)return unit*count;const offer=offers[0],offerQty=Math.floor(Number(offer.qty)),offerTotal=Number(offer.totalPrice),packs=Math.floor(count/offerQty),remainder=count%offerQty;return packs*offerTotal+remainder*unit;},
  discountPercent(price,compareAt){const current=Number(price||0),old=Number(compareAt||0);return old>current&&current>=0?Math.max(1,Math.round(((old-current)/old)*100)):0;},
  savingsHtml(price,compareAt){const current=Number(price||0),old=Number(compareAt||0),pct=this.discountPercent(current,old);if(!pct)return '';return `<div class="sale-saving-note"><i class="fa-solid fa-gift" aria-hidden="true"></i><span>Festive saving: <strong>${BF.money(old-current)}</strong> · ${pct}% off</span></div>`;},
  priceHtml(price,compareAt=0,extraClass=''){const current=Number(price||0),old=Number(compareAt||0),pct=this.discountPercent(current,old);if(!current)return 'View product';return old>current?`<span class="sale-price-wrap ${extraClass}"><del>${BF.money(old)}</del><strong>${BF.money(current)}</strong><span class="sale-pill"><i class="fa-solid fa-gift" aria-hidden="true"></i> Christmas · ${pct}% OFF</span></span>`:`<span class="sale-price-wrap ${extraClass}"><strong>${BF.money(current)}</strong></span>`;},
  stock(item,size='',variantId=''){
    const v=variantId&&this.hasVariants(item)?this.variant(item,variantId):item;
    if(this.isPreorder(item)){
      if(v?.available===false)return 0;
      if(!size)return Infinity;
      return BF_PREORDER_SIZES.includes(String(size).trim().toUpperCase())?Infinity:0;
    }
    if(v?.sizes&&Object.keys(v.sizes).length){const d=v.sizes[size]||{};return d.available===false?0:Math.max(0,Number(d.stock||0));}
    if(variantId&&this.hasVariants(item))return v.available===false?0:Math.max(0,Number(v.stock??0));
    return v?.available===false?0:Math.max(0,Number(v?.stock??0));
  },
  preorderSizes(){return [...BF_PREORDER_SIZES];},
  isPreorderSize(size=''){return BF_PREORDER_SIZES.includes(String(size||'').trim().toUpperCase());},
  sizeEntries(item,variantId=''){
    if(this.isPreorder(item))return BF_PREORDER_SIZES.map(size=>[size,{available:true,preorder:true}]);
    const v=variantId&&this.hasVariants(item)?this.variant(item,variantId):item;
    return Object.entries(v?.sizes||{});
  },
  fulfilment(item={}){
    const f=item?.fulfilment||{};
    const type=String(item?.fulfilmentType||f.type||(item?.preorder===true?'preorder':'standard')).trim().toLowerCase()==='preorder'?'preorder':'standard';
    const date=type==='preorder'?(item?.fulfilmentDate||item?.preorderDate||f.date||''):'';
    return {type,date,isPreorder:type==='preorder'};
  },
  isPreorder(item={}){return this.fulfilment(item).isPreorder;},
  preorderDate(item={}){return this.fulfilment(item).date||'';},
  wholesale(item={}){
    const raw=item?.wholesale||{};
    const tiers=(Array.isArray(raw.tiers)?raw.tiers:[]).map(t=>({minQty:Math.max(1,Math.floor(Number(t?.minQty||0))),price:Math.max(0,Number(t?.price||0))})).filter(t=>t.minQty>0&&t.price>0).sort((a,b)=>a.minQty-b.minQty);
    const minQty=Math.max(1,Math.floor(Number(raw.minQty||tiers[0]?.minQty||1)));
    return {enabled:raw.enabled===true,minQty,tiers};
  },
  isWholesale(item={}){return this.wholesale(item).enabled;},
  wholesalePriceForQty(itemOrWholesale={},qty=1){const data=itemOrWholesale?.wholesale?this.wholesale(itemOrWholesale):itemOrWholesale;const tiers=Array.isArray(data?.tiers)?data.tiers:[];const n=Math.max(1,Math.floor(Number(qty||1)));let selected=null;for(const tier of tiers){if(n>=Number(tier.minQty))selected=tier;}return selected?Number(selected.price):0;},
  wholesaleCompare(item,qty=1){const retail=this.price(item,{}),wholesale=this.wholesalePriceForQty(item,qty);return retail>wholesale&&wholesale>0?Math.max(1,Math.round(((retail-wholesale)/retail)*100)):0;},
  purchasable(item={},variantId='',size=''){
    if(item?.category==='ribbed'&&!this.hasVariants(item)){
      return ['flat','twisted'].some(style=>{const v=this.variant(item,style);return v.available!==false&&Number(v.stock||0)>0;});
    }
    if(item?.available===false)return false;
    if(this.isPreorder(item)){
      const v=this.hasVariants(item)?this.variant(item,variantId):item;
      if(v?.available===false)return false;
      return size?this.isPreorderSize(size):true;
    }
    if(this.hasVariants(item)){const selected=variantId?this.variant(item,variantId):null,vars=selected?[selected]:this.variants(item);return vars.some(v=>v.available!==false&&(v.sizes&&Object.keys(v.sizes).length?(size? v.sizes[size]?.available!==false&&Number(v.sizes[size]?.stock||0)>0:Object.values(v.sizes).some(d=>d?.available!==false&&Number(d?.stock||0)>0)):Number(v.stock||0)>0));}
    if(item?.sizes&&Object.keys(item.sizes).length)return Object.values(item.sizes).some(v=>v?.available!==false&&Number(v?.stock||0)>0);
    return Number(item?.stock||0)>0;
  },
  async loadCategories(){
    let saved={};try{saved=await BFStore.getDoc('products/categories',{});}catch(e){console.warn(e)}
    const byId=Object.fromEntries((saved.items||[]).map(x=>[x.id,x]));
    const items=(window.BF_CATEGORY_DEFAULTS||[]).map(x=>({...x,...(byId[x.id]||{}),id:x.id,system:x.system===true}));const localCategoryImages={smooth:'images/smooth-off-white-profile.jpeg',ribbed:'images/flat-ribbed-sample.jpeg',tops:'images/tank-top-lilac-lime-coral.jpeg','eyelet-hairbands':'images/eyelet-burgundy.jpeg'};for(const item of items){if((!item.image||/placeholder/i.test(String(item.image)))&&localCategoryImages[item.id])item.image=localCategoryImages[item.id];}
    for(const x of (saved.items||[]))if(!items.some(i=>i.id===x.id))items.push(x);
    items.forEach(bfSanitiseCategory);
    return items.filter(x=>x.deleted!==true).sort((a,b)=>Number(a.sortOrder||99)-Number(b.sortOrder||99)||String(a.name||'').localeCompare(String(b.name||'')));
  },
  categoryUrl(category){return category?.url||`collection.html?category=${encodeURIComponent(category?.id||'')}`;},
  async imageWithFallback(item,{variantId='',style='flat',allItems=[],categories=[]}={}){const direct=this.image(item,style,variantId);if(direct&&direct!=='images/placeholder-product.svg')return direct;return this.fallbackImage(item,allItems,categories);},
  variantImage(item,variantId='',allItems=[],categories=[]){const v=variantId&&this.hasVariants(item)?this.variant(item,variantId):this.featuredVariant(item);const direct=v?.image||item?.image||'';return direct&&direct!=='images/placeholder-product.svg'?direct:this.fallbackImage(item,allItems,categories);},
  bindVariantCards(root=document,lookup=()=>null){
    root.querySelectorAll('[data-bf-variant-card]').forEach(card=>{
      if(card.dataset.variantBound==='true')return;
      const product=lookup(card.dataset.productId||'');
      if(!product)return;
      card.dataset.variantBound='true';
      const image=card.querySelector('[data-card-image]');
      const colourLabel=card.querySelector('[data-card-colour]');
      const links=[...card.querySelectorAll('[data-card-link],[data-card-retail-link]')];
      const wholesaleLinks=[...card.querySelectorAll('[data-card-wholesale-link]')];
      const priceNode=card.querySelector('[data-card-price]');
      const buttons=[...card.querySelectorAll('[data-card-variant]')];
      const variants=this.variants(product).filter(v=>v.available!==false);
      if(!variants.length)return;
      const fallback=this.storefrontImage(product,[],[]);
      if(typeof Image!=='undefined')variants.forEach(v=>{const preload=new Image();preload.src=v.image||fallback;});
      let selectedId='';
      const setVariant=(id)=>{
        const variant=this.variant(product,id); if(!variant)return;
        selectedId=variant.id;
        const src=variant.image||fallback;
        if(image){if(image.getAttribute('src')!==src){image.classList.add('is-changing');image.onload=()=>image.classList.remove('is-changing');image.src=src;}image.alt=`${product.name||'Product'}${variant.color?' in '+variant.color:''}`;}
        if(colourLabel)colourLabel.textContent=variant.color||'';
        const status=card.querySelector('.catalog-status');
        if(status){const preorder=this.isPreorder(product),available=this.purchasable(product,variant.id);status.textContent=preorder?'Pre-order':available?'Available':'Sold out';status.classList.toggle('preorder',preorder);status.classList.toggle('out-of-stock',!available&&!preorder);}
        if(priceNode){const amount=this.price(product,{},variant.id),old=this.compareAtPrice(product,{},variant.id);priceNode.innerHTML=this.priceHtml(amount,old);}
        buttons.forEach(btn=>{const active=btn.dataset.cardVariant===variant.id;btn.classList.toggle('is-active',active);btn.setAttribute('aria-pressed',active?'true':'false');});
        const retailUrl=`item.html?id=${encodeURIComponent(product.id)}&variant=${encodeURIComponent(variant.id)}`;
        const wholesaleUrl=`wholesale-product.html?id=${encodeURIComponent(product.id)}&variant=${encodeURIComponent(variant.id)}`;
        const primaryMode=String(card.querySelector('[data-card-link]')?.dataset.cardLinkMode||card.dataset.bfLinkMode||'').toLowerCase();
        links.forEach(link=>link.href=primaryMode==='wholesale'&&link.hasAttribute('data-card-link')?wholesaleUrl:retailUrl);
        wholesaleLinks.forEach(link=>link.href=wholesaleUrl);
      };
      const defaultId=product.featuredVariantId||product.featuredColour||variants[0]?.id||'';
      setVariant(defaultId);
      let timer=null,hovered=false,focused=false,visible=true,index=Math.max(0,variants.findIndex(v=>v.id===selectedId));
      const stop=()=>{if(timer){clearInterval(timer);timer=null;}};
      const start=()=>{stop();if(variants.length<2||hovered||focused||!visible||window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches)return;timer=setInterval(()=>{index=(index+1)%variants.length;setVariant(variants[index].id);},3600);};
      buttons.forEach(btn=>{
        const choose=()=>{const next=variants.findIndex(v=>v.id===btn.dataset.cardVariant);if(next>=0)index=next;setVariant(btn.dataset.cardVariant||defaultId);};
        btn.addEventListener('mouseenter',()=>{hovered=true;stop();choose();});
        btn.addEventListener('focus',()=>{focused=true;stop();choose();});
        btn.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();choose();start();});
      });
      card.addEventListener('mouseenter',()=>{hovered=true;stop();});
      card.addEventListener('mouseleave',()=>{hovered=false;start();});
      card.addEventListener('focusin',()=>{focused=true;stop();});
      card.addEventListener('focusout',e=>{if(!card.contains(e.relatedTarget)){focused=false;start();}});
      if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{visible=entries.some(entry=>entry.isIntersecting);if(visible)start();else stop();},{threshold:.12});observer.observe(card);card._bfVariantObserver=observer;}
      start();
    });
  }
};
