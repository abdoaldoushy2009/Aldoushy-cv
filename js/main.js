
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

// فقاعات: تتوقف لما التاب يخفى، وانفجار صغير عند الوصول لكل سيكشن
(function () {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    document.addEventListener("visibilitychange", function () {
        document.body.classList.toggle("is-paused", document.hidden);
    });

    var sections = document.querySelectorAll("section[id]");
    if (!sections.length || reduce.matches) return;

    function spawn(layer, x, y, count) {
        if (layer.childElementCount > 24) return;
        for (var i = 0; i < count; i++) {
            var b = document.createElement("span");
            var size = 7 + Math.random() * 13;
            b.className = "burst-bubble";
            b.style.setProperty("--s", size.toFixed(1) + "px");
            b.style.setProperty("--dx", ((Math.random() * 2 - 1) * 42).toFixed(1) + "px");
            b.style.setProperty("--d", (2.4 + Math.random() * 1.3).toFixed(2) + "s");
            b.style.left = (x + (Math.random() * 2 - 1) * 26).toFixed(1) + "px";
            b.style.top = (y + (Math.random() * 2 - 1) * 20).toFixed(1) + "px";
            b.style.animationDelay = (i * 60 + Math.random() * 80).toFixed(0) + "ms";
            b.addEventListener("animationend", function () {
                this.remove();
            });
            layer.appendChild(b);
        }
    }

    function burst(section) {
        var layer = section.querySelector(".burst-layer");
        if (!layer) return;
        var fauna = section.querySelector(".sea-fauna");
        var box = section.getBoundingClientRect();
        var x, y;
        if (fauna) {
            var f = fauna.getBoundingClientRect();
            x = f.left - box.left + f.width / 2;
            y = f.top - box.top + f.height / 2;
        } else {
            x = box.width / 2;
            y = 120;
        }
        spawn(layer, x, y, 7);
    }

    if (!("IntersectionObserver" in window)) return;
    var inside = new WeakSet();
    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.intersectionRatio > 0.3) {
                if (!inside.has(entry.target)) {
                    inside.add(entry.target);
                    burst(entry.target);
                }
            } else if (entry.intersectionRatio === 0) {
                inside.delete(entry.target);
            }
        });
    }, { threshold: [0, 0.3] });

    sections.forEach(function (s) {
        observer.observe(s);
    });
})();

// كائن بيعوم في الخلفية: بيتحرك بهدوء في الصفحة ويهرب لما الماوس يقرب منه
(function () {
    var el = document.getElementById("swimmer");
    if (!el) return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    var W = window.innerWidth;
    var H = window.innerHeight;
    var x = W * 0.12;
    var y = H * 0.22;
    var tx = x;
    var ty = y;
    var facing = 1;
    var SPEED = 26;
    var boost = 0;
    var wait = 0.6;
    var last = 0;
    var raf = 0;
    var FLEE = 170;
    var pointer = { x: -9999, y: -9999 };

    function size() {
        return window.innerWidth < 700 ? 38 : 54;
    }

    function clamp() {
        var w = size();
        var h = w * 0.58;
        x = Math.min(Math.max(x, 4), Math.max(4, W - w - 4));
        y = Math.min(Math.max(y, 4), Math.max(4, H - h - 4));
    }

    function draw() {
        el.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0) scaleX(" + facing + ")";
    }

    function measure() {
        W = window.innerWidth;
        H = window.innerHeight;
        var w = size();
        el.style.width = w + "px";
        el.style.height = (w * 0.58).toFixed(1) + "px";
        clamp();
        draw();
    }

    function pickTarget() {
        var pad = 24;
        tx = pad + Math.random() * Math.max(20, W - 2 * pad);
        ty = pad + Math.random() * Math.max(20, H - 2 * pad);
        wait = 0.4 + Math.random() * 1.8;
    }

    function flee() {
        var dx = x - pointer.x;
        var dy = y - pointer.y;
        var d = Math.sqrt(dx * dx + dy * dy) || 1;
        var reach = 240 + Math.random() * 140;
        tx = x + (dx / d) * reach;
        ty = y + (dy / d) * reach;
        var w = size();
        tx = Math.min(Math.max(tx, 6), Math.max(6, W - w - 6));
        ty = Math.min(Math.max(ty, 6), Math.max(6, H - w * 0.58 - 6));
        boost = 1.2;
    }

    function step(now) {
        raf = 0;
        if (document.hidden) {
            last = 0;
            return;
        }
        if (!last) last = now;
        var dt = Math.min(0.05, (now - last) / 1000);
        last = now;

        var dx = pointer.x - x;
        var dy = pointer.y - y;
        if (Math.sqrt(dx * dx + dy * dy) < FLEE) {
            flee();
        }
        if (boost > 0) boost = Math.max(0, boost - dt);

        if (wait > 0) {
            wait -= dt;
        } else {
            var gx = tx - x;
            var gy = ty - y;
            var gd = Math.sqrt(gx * gx + gy * gy);
            if (gd < 8) {
                pickTarget();
            } else {
                var v = (boost > 0 ? 165 : SPEED) * dt;
                var sx = (gx / gd) * v;
                x += sx;
                y += (gy / gd) * v;
                if (Math.abs(sx) > 0.2) {
                    facing = sx > 0 ? 1 : -1;
                }
                clamp();
            }
        }
        draw();
        schedule();
    }

    function schedule() {
        if (!raf) raf = window.requestAnimationFrame(step);
    }

    window.addEventListener("pointermove", function (e) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
    }, { passive: true });

    document.addEventListener("pointerleave", function () {
        pointer.x = -9999;
        pointer.y = -9999;
    }, { passive: true });

    window.addEventListener("resize", measure);

    document.addEventListener("visibilitychange", function () {
        if (!document.hidden) {
            last = 0;
            schedule();
        }
    });

    measure();
    pickTarget();

    if (reduce.matches) {
        el.style.opacity = "0.3";
        return;
    }
    schedule();
})();
