
 // كود JavaScript

// إضافة class active إلى الهيدر عند التمرير
let header = document.querySelector("header");

window.onscroll = function () {
    if (this.scrollY >= 50) {
        header.classList.add("active");
    } else {
        header.classList.remove("active");
    }
};

let nav_links = document.getElementById("links");

function Open_colose_Menu() {
    nav_links.classList.toggle("active");
}

// فتح الروابط في علامات تبويب جديدة
// التمرير السلس إلى العناصر
document.getElementById("education-nav").addEventListener("click", function (event) {
    event.preventDefault();
    document.getElementById("education").scrollIntoView({
        behavior: 'smooth'
    });
});

document.getElementById("Former-nav").addEventListener("click", function (event) {
    event.preventDefault();
    document.getElementById("Former").scrollIntoView({
        behavior: 'smooth'
    });
});

document.getElementById("some-nav").addEventListener("click", function (event) {
    event.preventDefault();
    document.getElementById("some").scrollIntoView({
        behavior: 'smooth'
    });
});

document.getElementById("some-nav").addEventListener("click", function (event) {
    event.preventDefault();
    document.getElementById("some").scrollIntoView({
        behavior: 'smooth'
    });
});

document.getElementById("Contact_nav").addEventListener("click", function (event) {
    event.preventDefault();
    document.getElementById("contact").scrollIntoView({
        behavior: 'smooth'
    });
});



// تهيئة EmailJS

// إغلاق قائمة الموبايل بعد اختيار رابط
["education-nav", "Former-nav", "some-nav", "Contact_nav"].forEach(function (id) {
    var link = document.getElementById(id);
    if (link) {
        link.addEventListener("click", function () {
            if (nav_links) nav_links.classList.remove("active");
        });
    }
});

// مؤشر العمق: السلحفاة تنزل مع الصفحة ويظهر العمق بالأمتار
(function () {
    var rig = document.getElementById("sea-rig");
    var depth = document.getElementById("sea-depth");
    if (!rig) return;
    var MAX_DEPTH = 480;
    var maxScroll = 0;
    var ticking = false;

    function measure() {
        maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    }

    function update() {
        ticking = false;
        var y = window.scrollY || window.pageYOffset || 0;
        var p = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
        var travel = Math.max(0, window.innerHeight - 150);
        rig.style.transform = "translate3d(0," + (84 + p * travel).toFixed(1) + "px,0)";
        if (depth) {
            depth.textContent = (Math.round(p * MAX_DEPTH / 5) * 5) + " m";
        }
    }

    function onScroll() {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(update);
        }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", function () {
        measure();
        update();
    });
    window.addEventListener("load", function () {
        measure();
        update();
    });
    measure();
    update();
})();

// نموذج التواصل: يفتح برنامج البريد عند الزائر ومكتوب فيه عنوان المستلم
(function () {
    var form = document.getElementById("contact-form");
    if (!form) return;
    var note = document.getElementById("form-note");
    var TO = "aldoushy@gmail.com";

    function say(text, isError) {
        if (!note) return;
        note.textContent = text;
        if (isError) {
            note.classList.add("is-error");
        } else {
            note.classList.remove("is-error");
        }
    }

    function value(name) {
        var el = form.querySelector('[name="' + name + '"]');
        return el ? el.value.trim() : "";
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        var honey = form.querySelector('[name="_honey"]');
        if (honey && honey.value) {
            return;
        }
        var name = value("name");
        var email = value("email");
        var phone = value("mobile_number");
        var subject = value("subject");
        var message = value("message");
        if (!name || !email || !message) {
            say("Please fill in your name, your email and a message.", true);
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
            say("That email address does not look right. Please check it.", true);
            return;
        }
        var lines = ["Name: " + name, "Email: " + email];
        if (phone) {
            lines.push("Mobile: " + phone);
        }
        lines.push("", message);
        var href = "mailto:" + TO +
            "?subject=" + encodeURIComponent(subject || ("Message from " + name + " via the CV page")) +
            "&body=" + encodeURIComponent(lines.join("\n"));
        say("Opening your mail app with this message ready to send to " + TO + ". Nothing has been sent yet - press Send in your mail app.");
        window.location.href = href;
    });
})();
