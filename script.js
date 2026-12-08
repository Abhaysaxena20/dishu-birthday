
/* =================================
   DISHU'S 3D BIRTHDAY UNIVERSE
================================= */

let scene, camera, renderer;
let stars = [];
let clouds = [];
let animationId;

function initUniverse() {

    const container = document.getElementById("universe");

    if (!container) return;

    if (!window.THREE) {
        container.style.background =
            "radial-gradient(circle, #693a91, #130722)";
        return;
    }

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x130720);

    camera = new THREE.PerspectiveCamera(
        65,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );

    camera.position.z = 35;

    renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );

    container.appendChild(renderer.domElement);

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambient);

    const pinkLight = new THREE.PointLight(0xff8ce8, 3, 100);
    pinkLight.position.set(0, 8, 15);
    scene.add(pinkLight);

    const purpleLight = new THREE.PointLight(0x9b62ff, 2, 100);
    purpleLight.position.set(-15, -5, 10);
    scene.add(purpleLight);

    // Stars
    const starGeometry = new THREE.BufferGeometry();
    const starPositions = [];

    for (let i = 0; i < 1500; i++) {
        starPositions.push(
            (Math.random() - 0.5) * 150,
            (Math.random() - 0.5) * 100,
            (Math.random() - 0.5) * 100
        );
    }

    starGeometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(starPositions, 3)
    );

    const starMaterial = new THREE.PointsMaterial({
        color: 0xffd9ff,
        size: 0.16,
        transparent: true,
        opacity: 0.9
    });

    const starField = new THREE.Points(
        starGeometry,
        starMaterial
    );

    scene.add(starField);
    stars.push(starField);

    // Floating 3D clouds
    const cloudMaterial = new THREE.MeshStandardMaterial({
        color: 0xc8a8ff,
        transparent: true,
        opacity: 0.25,
        roughness: 1
    });

    for (let i = 0; i < 20; i++) {

        const cloud = new THREE.Group();

        for (let j = 0; j < 5; j++) {

            const geometry = new THREE.SphereGeometry(
                1.5 + Math.random() * 1.5,
                16,
                16
            );

            const sphere = new THREE.Mesh(
                geometry,
                cloudMaterial.clone()
            );

            sphere.position.set(
                j * 1.5,
                Math.random() * 1.2,
                Math.random() * 1.5
            );

            cloud.add(sphere);
        }

        cloud.position.set(
            (Math.random() - 0.5) * 90,
            (Math.random() - 0.5) * 35,
            -15 - Math.random() * 35
        );

        cloud.userData.speed = 0.01 + Math.random() * 0.025;

        scene.add(cloud);
        clouds.push(cloud);
    }

    animateUniverse();
}

function animateUniverse() {

    animationId = requestAnimationFrame(animateUniverse);

    stars.forEach(star => {
        star.rotation.y += 0.0003;
        star.rotation.x += 0.0001;
    });

    clouds.forEach(cloud => {

        cloud.position.x += cloud.userData.speed;

        if (cloud.position.x > 55) {
            cloud.position.x = -55;
        }
    });

    renderer.render(scene, camera);
}

// Resize
window.addEventListener("resize", () => {

    if (!camera || !renderer) return;

    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
});


/* =================================
   NAVIGATION
================================= */

function enterWorld() {

    showSection("birthday");

    document.getElementById("navigation")
        ?.classList.remove("hidden");
}

function showSection(sectionId) {

    document.querySelectorAll(".screen").forEach(section => {
        section.classList.add("hidden");
    });

    const target = document.getElementById(sectionId);

    if (target) {
        target.classList.remove("hidden");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    const navigation = document.getElementById("navigation");

    if (navigation) {
        if (sectionId !== "home") {
            navigation.classList.remove("hidden");
        } else {
            navigation.classList.add("hidden");
        }
    }
}


/* =================================
   BIRTHDAY CAKE
================================= */

let candlesBlown = false;

function blowCandles() {

    if (candlesBlown) return;

    candlesBlown = true;

    document.getElementById("flames")
        ?.classList.add("blown");

    const instruction = document.getElementById("cakeInstruction");

    if (instruction) {
        instruction.innerHTML =
            "🌟 Your wish is on its way, Dishu! ❤️";
    }

    celebrate();
}


/* =================================
   DISHU'S BIRTHDAY MUSIC
================================= */

// One music player for the entire website
const birthdaySong = new Audio("music/dishu-birthday.mp3");

birthdaySong.loop = true;
birthdaySong.volume = 0.7;

// Play music when the birthday card opens
function openBirthdayCard() {

    birthdaySong.play()
        .then(() => {
            console.log("Dishu's birthday music started!");

            const musicBtn = document.getElementById("musicBtn");

            if (musicBtn) {
                musicBtn.textContent = "♫ Playing";
            }
        })
        .catch(error => {
            console.error("Music playback error:", error);
            alert("Please click the Music button to start the song.");
        });
}

// Music button: Play and Pause
function toggleMusic() {

    if (birthdaySong.paused) {

        birthdaySong.play()
            .then(() => {

                const musicBtn = document.getElementById("musicBtn");

                if (musicBtn) {
                    musicBtn.textContent = "♫ Playing";
                }

            })
            .catch(error => {

                console.error("Could not play music:", error);

                alert(
                    "Music could not play. Please check that " +
                    "music/dishu-birthday.mp3 exists."
                );

            });

    } else {

        birthdaySong.pause();

        const musicBtn = document.getElementById("musicBtn");

        if (musicBtn) {
            musicBtn.textContent = "♪ Music";
        }

    }
}



/* =================================
   SURPRISE GIFTS
================================= */

const gifts = {

    love: {
        icon: "💝",
        title: "My Love, Dishu",
        message:
            "If the entire world were filled with flowers, " +
            "I would still choose the one that reminds me of you. " +
            "You make ordinary moments feel magical. " +
            "Never forget how special you are to me. ❤️"
    },

    promise: {
        icon: "🌹",
        title: "A Promise For You",
        message:
            "I promise to celebrate your happiness, " +
            "respect your dreams, encourage you to shine " +
            "and always wish the very best for you. " +
            "May your smile never fade. ❤️"
    },

    dream: {
        icon: "✨",
        title: "My Wish For You",
        message:
            "May every star bring you a beautiful opportunity, " +
            "every sunrise bring you hope, and every day " +
            "bring you another reason to smile. " +
            "Happy Birthday, Dishu! 💗"
    }

};

function openGift(type) {

    const gift = gifts[type];

    if (!gift) return;

    document.getElementById("modalIcon").textContent =
        gift.icon;

    document.getElementById("modalTitle").textContent =
        gift.title;

    document.getElementById("modalMessage").textContent =
        gift.message;

    document.getElementById("giftModal")
        .classList.remove("hidden");

    createParticles(15);
}

function closeGift() {

    document.getElementById("giftModal")
        ?.classList.add("hidden");
}


/* =================================
   PHOTO GALLERY - PERMANENT STORAGE
   Uses IndexedDB to save photos
================================= */

const photoUpload = document.getElementById("photoUpload");
const photoGallery = document.getElementById("photoGallery");

const DB_NAME = "DishuBirthdayPhotos";
const DB_VERSION = 1;
const STORE_NAME = "photos";

let photoDatabase = null;
let activePhotoURLs = [];

// Open or create the IndexedDB database
function openPhotoDatabase() {

    return new Promise((resolve, reject) => {

        if (!window.indexedDB) {
            reject(new Error("Your browser does not support IndexedDB."));
            return;
        }

        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = function(event) {

            const database = event.target.result;

            if (!database.objectStoreNames.contains(STORE_NAME)) {

                database.createObjectStore(STORE_NAME, {
                    keyPath: "id",
                    autoIncrement: true
                });

            }
        };

        request.onsuccess = function(event) {
            photoDatabase = event.target.result;
            resolve(photoDatabase);
        };

        request.onerror = function() {
            reject(request.error);
        };

    });
}


// Save one image in IndexedDB
function savePhoto(file) {

    return new Promise((resolve, reject) => {

        const transaction = photoDatabase.transaction(
            [STORE_NAME],
            "readwrite"
        );

        const store = transaction.objectStore(STORE_NAME);

        const request = store.add({
            name: file.name,
            type: file.type,
            image: file,
            dateAdded: new Date().toISOString()
        });

        request.onsuccess = function() {
            resolve(request.result);
        };

        request.onerror = function() {
            reject(request.error);
        };

    });
}


// Get all saved photos
function getSavedPhotos() {

    return new Promise((resolve, reject) => {

        const transaction = photoDatabase.transaction(
            [STORE_NAME],
            "readonly"
        );

        const store = transaction.objectStore(STORE_NAME);
        const request = store.getAll();

        request.onsuccess = function() {
            resolve(request.result);
        };

        request.onerror = function() {
            reject(request.error);
        };

    });
}


// Delete a saved photo
function deleteSavedPhoto(photoId) {

    return new Promise((resolve, reject) => {

        const transaction = photoDatabase.transaction(
            [STORE_NAME],
            "readwrite"
        );

        const store = transaction.objectStore(STORE_NAME);
        const request = store.delete(photoId);

        request.onsuccess = function() {
            resolve();
        };

        request.onerror = function() {
            reject(request.error);
        };

    });
}


// Release old temporary image URLs
function clearPhotoURLs() {

    activePhotoURLs.forEach(url => {
        URL.revokeObjectURL(url);
    });

    activePhotoURLs = [];
}


// Display saved photos
async function displaySavedPhotos() {

    if (!photoGallery || !photoDatabase) return;

    try {

        const photos = await getSavedPhotos();

        clearPhotoURLs();

        photoGallery.innerHTML = "";

        if (photos.length === 0) {

            photoGallery.innerHTML =
                '<div class="photo-placeholder">' +
                '<span>📸</span>' +
                '<p>Add your beautiful memories.</p>' +
                '</div>';

            return;
        }

        photos.forEach(photo => {

            const imageURL = URL.createObjectURL(photo.image);

            activePhotoURLs.push(imageURL);

            const card = document.createElement("div");
            card.className = "photo-card";

            const image = document.createElement("img");

            image.src = imageURL;
            image.alt = "Dishu's memory";
            image.loading = "lazy";

            const deleteButton = document.createElement("button");

            deleteButton.type = "button";
            deleteButton.textContent = "✕";
            deleteButton.title = "Delete this photo";
            deleteButton.className = "delete-photo-btn";

            deleteButton.addEventListener("click", async function() {

                const confirmed = confirm(
                    "Do you want to delete this memory?"
                );

                if (!confirmed) return;

                try {

                    await deleteSavedPhoto(photo.id);

                    await displaySavedPhotos();

                } catch (error) {

                    console.error("Photo deletion failed:", error);
                    alert("Could not delete this photo. Please try again.");

                }

            });

            card.appendChild(image);
            card.appendChild(deleteButton);

            photoGallery.appendChild(card);

        });

    } catch (error) {

        console.error("Could not display saved photos:", error);

        photoGallery.innerHTML =
            '<div class="photo-placeholder">' +
            '<span>⚠️</span>' +
            '<p>Could not load your photos.</p>' +
            '</div>';

    }
}


// Handle image upload
if (photoUpload) {

    photoUpload.addEventListener("change", async function(event) {

        const files = Array.from(event.target.files || []);

        if (files.length === 0) return;

        if (!photoDatabase) {
            alert("Photo storage is not ready. Please refresh the page.");
            event.target.value = "";
            return;
        }

        const imageFiles = files.filter(file =>
            file.type.startsWith("image/")
        );

        if (imageFiles.length === 0) {
            alert("Please select valid image files.");
            event.target.value = "";
            return;
        }

        try {

            for (const file of imageFiles) {

                await savePhoto(file);

            }

            // Reload gallery after saving
            await displaySavedPhotos();

            console.log("Photos saved successfully!");

        } catch (error) {

            console.error("Photo upload failed:", error);

            alert(
                "Could not save your photos. " +
                "Your browser storage may be full."
            );

        }

        // Allow selecting the same image again
        event.target.value = "";

    });

}


// Initialize photo database and load photos after refresh
async function initializePhotoGallery() {

    if (!photoGallery) return;

    try {

        await openPhotoDatabase();

        await displaySavedPhotos();

        console.log("Dishu's photo gallery is ready!");

    } catch (error) {

        console.error("Photo database error:", error);

        photoGallery.innerHTML =
            '<div class="photo-placeholder">' +
            '<span>⚠️</span>' +
            '<p>Photo storage could not be started.</p>' +
            '</div>';

    }
}


/* =================================
   MUSIC
================================= */

const music = document.getElementById("birthdayMusic");
const musicBtn = document.getElementById("musicBtn");

music.volume = 0.7;

function toggleMusic() {

    if (music.paused) {

        music.play()
            .then(() => {
                musicBtn.textContent = "♫ Playing";
                console.log("Music started successfully!");
            })
            .catch((error) => {
                musicBtn.textContent = "♪ Music";
                console.error("Music playback failed:", error);
                alert("Music could not play. Check your MP3 file path.");
            });

    } else {

        music.pause();
        musicBtn.textContent = "♪ Music";

    }
}


/* =================================
   FIREWORKS AND CELEBRATION
================================= */

function createParticles(count = 40) {

    const container = document.getElementById("celebration");

    if (!container) return;

    const symbols = [
        "❤️", "💖", "✨", "🌸", "💕", "🎉", "⭐"
    ];

    for (let i = 0; i < count; i++) {

        const particle = document.createElement("div");

        particle.className = "particle";

        particle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.left = (10 + Math.random() * 80) + "vw";

        particle.style.top = (15 + Math.random() * 65) + "vh";

        particle.style.setProperty(
            "--x",
            (Math.random() - 0.5) * 450 + "px"
        );

        particle.style.setProperty(
            "--y",
            (Math.random() - 0.5) * 450 + "px"
        );

        container.appendChild(particle);

        setTimeout(() => particle.remove(), 2600);

    }
}

function celebrate() {

    createParticles(80);

}


/* =================================
   INITIALIZE
================================= */

initUniverse();
initializePhotoGallery();
