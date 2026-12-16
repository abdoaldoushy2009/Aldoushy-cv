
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

// قرش مقصوص بخلفية شفافة وجسمه مقسوم نصين: النص الخلفي بيلف حوالين المفصل فالديل بيتحرك
(function () {
    var nodes = document.querySelectorAll(".swimmer");
    if (!nodes.length) return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    var W = window.innerWidth;
    var H = window.innerHeight;
    var pointer = { x: -9999, y: -9999 };
    var sprites = [];
    var last = 0;
    var raf = 0;
    var TAU = Math.PI * 2;

    function clamp(s) {
        s.x = Math.min(Math.max(s.x, -s.w * 0.2), Math.max(-s.w * 0.2, W - s.w * 0.8));
        s.y = Math.min(Math.max(s.y, -s.h * 0.2), Math.max(-s.h * 0.2, H - s.h * 0.8));
    }

    function wander(s) {
        var pad = 30;
        s.tx = pad + Math.random() * Math.max(20, W - s.w - 2 * pad);
        s.ty = pad + Math.random() * Math.max(20, H - s.h - 2 * pad);
        s.wait = 0.2 + Math.random() * 1.6;
    }

    function draw(s) {
        var bob = Math.sin(s.phase) * 1.5;
        s.el.style.transform = "translate3d(" + s.x.toFixed(1) + "px," + (s.y + bob).toFixed(1) + "px,0) rotate(" + s.pitch.toFixed(2) + "deg)";
        s.flipEl.style.transform = "scaleX(" + s.flip + ")";
        s.backEl.style.transform = "rotate(" + s.tail.toFixed(2) + "deg)";
        s.frontEl.style.transform = "rotate(" + s.head.toFixed(2) + "deg)";
    }

    for (var i = 0; i < nodes.length; i++) {
        var el = nodes[i];
        var s = {
            el: el,
            flipEl: el.querySelector(".shark-flip"),
            frontEl: el.querySelector(".shark-front"),
            backEl: el.querySelector(".shark-back"),
            x: W * (0.18 + 0.2 * i),
            y: H * (0.24 + 0.16 * i),
            vx: 0, vy: 0, tx: 0, ty: 0,
            w: el.offsetWidth || 250,
            h: el.offsetHeight || 100,
            wait: 0.25 * i,
            bite: 0,
            cool: 0,
            flip: 1,
            pitch: 0,
            phase: Math.random() * TAU,
            tail: 0,
            head: 0
        };
        s.tx = s.x;
        s.ty = s.y;
        sprites.push(s);
    }

    function measure() {
        W = window.innerWidth;
        H = window.innerHeight;
        for (var i = 0; i < sprites.length; i++) {
            var s = sprites[i];
            s.w = s.el.offsetWidth || 250;
            s.h = s.el.offsetHeight || 100;
            clamp(s);
            draw(s);
        }
    }

    function step(now) {
        raf = 0;
        if (document.hidden) { last = 0; return; }
        if (!last) last = now;
        var dt = Math.min(0.05, (now - last) / 1000);
        last = now;

        for (var i = 0; i < sprites.length; i++) {
            var s = sprites[i];
            var cx = s.x + s.w / 2;
            var cy = s.y + s.h / 2;
            var seen = pointer.x > -9000;
            var rad = s.pitch * Math.PI / 180;
            var dirx = s.flip * -Math.cos(rad);
            var diry = -Math.sin(rad);
            var noseReach = s.w / 2 - s.h * 0.18;
            var nx = cx + dirx * noseReach;
            var ny = cy + diry * noseReach;
            var pdx = pointer.x - nx;
            var pdy = pointer.y - ny;
            var ndist = Math.sqrt(pdx * pdx + pdy * pdy);
            var biteRange = Math.max(46, s.h * 0.85);

            if (s.cool > 0) s.cool -= dt;

            if (seen && ndist < 900 && s.cool <= 0) {
                s.tx = pointer.x - s.w / 2;
                s.ty = pointer.y - s.h / 2;
                s.wait = 0;
                if (ndist < biteRange) {
                    s.el.classList.add("is-biting");
                    s.bite = 0.42;
                    s.cool = 1.1;
                    var d = ndist || 1;
                    s.vx = (-pdx / d) * 240;
                    s.vy = (-pdy / d) * 240;
                    s.tx = s.x - (pdx / d) * 380;
                    s.ty = s.y - (pdy / d) * 380;
                    s.wait = 0.45;
                }
            } else if (s.cool <= 0) {
                if (s.wait <= 0) wander(s);
            }

            if (s.bite > 0) {
                s.bite -= dt;
                if (s.bite <= 0) s.el.classList.remove("is-biting");
            }

            var gx = s.tx - s.x;
            var gy = s.ty - s.y;
            var gd = Math.sqrt(gx * gx + gy * gy);
            var maxv = s.cool > 0 ? 165 : 235;
            var k = 1 - Math.exp(-dt / 0.32);

            if (s.wait > 0) {
                s.wait -= dt;
                s.vx += (0 - s.vx) * Math.min(1, dt * 3);
                s.vy += (0 - s.vy) * Math.min(1, dt * 3);
            } else if (gd > 4) {
                s.vx += ((gx / gd) * maxv - s.vx) * k;
                s.vy += ((gy / gd) * maxv - s.vy) * k;
            }

            s.x += s.vx * dt;
            s.y += s.vy * dt;
            clamp(s);

            var speed = Math.sqrt(s.vx * s.vx + s.vy * s.vy);

            // الديل: أسرع لما بيجري ورا الماوس، أهدى وهو بيلف
            var freq = 0.8 + Math.min(1.7, speed / 130);
            s.phase += dt * TAU * freq;
            s.tail = Math.sin(s.phase) * (7.5 + Math.min(4.5, speed / 55));
            s.head = -Math.sin(s.phase) * 1.4;

            // الاتجاه: الصورة بتبص شمال، فبنعكسها لما يسبح يمين
            if (Math.abs(s.vx) > 12) s.flip = s.vx < 0 ? 1 : -1;
            var want = Math.atan2(s.vy, Math.max(45, Math.abs(s.vx))) * 180 / Math.PI;
            want = Math.max(-22, Math.min(22, want)) * (s.flip === 1 ? -1 : 1);
            s.pitch += (want - s.pitch) * Math.min(1, dt * 2.6);

            draw(s);
        }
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
        if (!document.hidden) { last = 0; schedule(); }
    });

    measure();
    if (reduce.matches) {
        for (var m = 0; m < sprites.length; m++) sprites[m].el.style.opacity = "0.3";
        return;
    }
    schedule();
})();
