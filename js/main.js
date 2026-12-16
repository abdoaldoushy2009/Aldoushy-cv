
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

// محرك السباحة: كل كائن بيمشي لقدام في اتجاه واحد بس، بيخرج من الشاشة وبيرجع من الناحية التانية.
// مفيش رجوع لورا ولا لف مفاجئ، ومفيش كائنين بيركبوا على بعض، ومحدش بيدخل في الهيدر.
(function () {
    var nodes = document.querySelectorAll(".swimmer");
    if (!nodes.length) return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    var W = window.innerWidth;
    var H = window.innerHeight;
    var pointer = { x: -9999, y: -9999, on: false, t: -99999 };
    var sprites = [];
    var headerBox = null;
    var last = 0;
    var raf = 0;
    var TAU = Math.PI * 2;

    function updateHeader() {
        var h = document.querySelector("header");
        headerBox = h ? h.getBoundingClientRect() : null;
    }

    function topLimit() {
        return (headerBox ? headerBox.bottom : 0) + 8;
    }

    function spawn(s, first) {
        s.dir = Math.random() < 0.5 ? 1 : -1;
        s.cruise = s.base * (0.8 + Math.random() * 0.5);
        var top = topLimit();
        var bottom = Math.max(top + 10, H - s.h - 12);
        s.y = top + Math.random() * (bottom - top);
        s.yTarget = s.y;
        s.retarget = 1 + Math.random() * 2.5;
        if (first) s.x = 40 + Math.random() * Math.max(40, W - s.w - 80);
        else s.x = s.dir > 0 ? -s.w - 30 : W + 30;
        s.depth = 0.88 + Math.random() * 0.24;
        s.freqY = 0.12 + Math.random() * 0.16;
        s.ampY = 26 + Math.random() * 54;
        s.surge = Math.random() * TAU;
        s.driftT = Math.random() * 10;
        s.yHome = s.y;
        s.flip = s.dir > 0 ? -1 : 1;
        s.vx = s.dir * s.cruise;
        s.vy = 0;
        s.pitch = 0;
        s.phase = Math.random() * TAU;
        s.bite = 0;
    }

    for (var i = 0; i < nodes.length; i++) {
        var el = nodes[i];
        var parts = [];
        var list = el.querySelectorAll(".swim-part");
        for (var k = 0; k < list.length; k++) {
            parts.push({
                el: list[k],
                amp: parseFloat(list[k].getAttribute("data-amp")) || 0,
                phase: parseFloat(list[k].getAttribute("data-phase")) || 0,
                grow: list[k].getAttribute("data-grow") === "1"
            });
        }
        var role = el.getAttribute("data-role") || "wander";
        var s = {
            el: el,
            role: role,
            flipEl: el.querySelector(".swim-flip"),
            biteEl: el.querySelector(".shark-bite"),
            parts: parts,
            w: el.offsetWidth || 200,
            h: el.offsetHeight || 80,
            base: role === "hunter" ? 78 : (role === "prey" ? 46 : 30),
            wobble: 0.7 + Math.random() * 0.9,
            x: 0, y: 0, vx: 0, vy: 0,
            dir: 1, cruise: 50, yTarget: 0, retarget: 1,
            flip: 1, pitch: 0, phase: 0, bite: 0
        };
        sprites.push(s);
    }

    function measure() {
        updateHeader();
        W = window.innerWidth;
        H = window.innerHeight;
        for (var i = 0; i < sprites.length; i++) {
            var s = sprites[i];
            s.w = s.el.offsetWidth || 200;
            s.h = s.el.offsetHeight || 80;
            if (!s.started) { spawn(s, true); s.started = true; }
            var top = topLimit();
            var bottom = Math.max(top + 10, H - s.h - 12);
            if (s.y < top) s.y = top;
            if (s.y > bottom) s.y = bottom;
        }
        drawAll();
    }

    function drawAll() {
        for (var i = 0; i < sprites.length; i++) draw(sprites[i]);
    }

    function draw(s) {
        var speed = Math.sqrt(s.vx * s.vx + s.vy * s.vy);
        var bob = Math.sin(s.phase) * (s.role === "hunter" ? 1.5 : 2.0);
        s.el.style.transform = "translate3d(" + s.x.toFixed(1) + "px," + (s.y + bob).toFixed(1) + "px,0) rotate(" + s.pitch.toFixed(2) + "deg) scale(" + (s.depth || 1).toFixed(3) + ")";
        s.el.style.opacity = (0.6 + ((s.depth || 1) - 0.88) * 0.9).toFixed(2);
        if (s.flipEl) s.flipEl.style.transform = "scaleX(" + s.flip + ")";
        for (var i = 0; i < s.parts.length; i++) {
            var p = s.parts[i];
            var amp = p.amp;
            if (p.grow) amp = amp * (1 + Math.min(0.6, speed / 120));
            p.el.style.transform = "rotate(" + (Math.sin(s.phase + p.phase) * amp).toFixed(2) + "deg)";
        }
    }

    function step(now) {
        raf = 0;
        if (document.hidden) { last = 0; return; }
        if (!last) last = now;
        var dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        var pointerLive = pointer.on && (now - pointer.t) < 1500;
        var top = topLimit();

        for (var i = 0; i < sprites.length; i++) {
            var s = sprites[i];
            var cx = s.x + s.w / 2;
            var cy = s.y + s.h / 2;
            var boost = 1;

            // انسياب طبيعي: مسار متموج ببطء حوالين خط البيت، مش قفزات
            s.driftT += dt;
            var bottomT = Math.max(top + 10, H - s.h - 12);
            var home = Math.min(Math.max(s.yHome, top), bottomT);
            s.yTarget = home + Math.sin(s.driftT * s.freqY * TAU + s.surge) * s.ampY;
            s.yTarget = Math.min(Math.max(s.yTarget, top), bottomT);
            // خط البيت نفسه بيميل بحرية كل فترة
            if (Math.random() < dt * 0.08) {
                s.yHome = top + Math.random() * (bottomT - top);
            }

            if (s.role === "prey") {
                // بتسرع وتبعد بفريقها لفوق أو لتحت، بس عمرها ما بترجع لورا
                var threatY = null;
                for (var j = 0; j < sprites.length; j++) {
                    var o = sprites[j];
                    if (o.role !== "hunter") continue;
                    var dx = (o.x + o.w / 2) - cx;
                    var dy = (o.y + o.h / 2) - cy;
                    if (Math.abs(dx) < 320 && Math.abs(dy) < 150) {
                        threatY = o.y + o.h / 2;
                        boost = 1.9;
                    }
                }
                if (pointerLive) {
                    var px = pointer.x - cx, py = pointer.y - cy;
                    if (Math.abs(px) < 240 && Math.abs(py) < 180) {
                        boost = Math.max(boost, 1.8);
                        threatY = pointer.y;
                    }
                }
                if (threatY !== null) {
                    var away = cy < threatY ? -1 : 1;
                    s.yTarget = cy + away * 180;
                    var b2 = Math.max(top + 10, H - s.h - 12);
                    s.yTarget = Math.min(Math.max(s.yTarget, top), b2);
                }
            } else if (s.role === "hunter") {
                // بيلحق أي سمكة قدامه في نفس اتجاهه، من غير ما يلف ويرجع
                for (var q = 0; q < sprites.length; q++) {
                    var f = sprites[q];
                    if (f.role !== "prey") continue;
                    var fdx = (f.x + f.w / 2) - cx;
                    var fdy = (f.y + f.h / 2) - cy;
                    if (fdx * s.dir > 0 && Math.abs(fdx) < 460 && Math.abs(fdy) < 130) {
                        s.yTarget = f.y + f.h / 2 - s.h / 2;
                        boost = 1.45;
                        if (Math.abs(fdx) < s.w * 0.45 && Math.abs(fdy) < s.h * 0.5) {
                            if (s.bite <= 0 && s.biteEl) {
                                s.el.classList.add("is-biting");
                                s.bite = 0.42;
                            }
                        }
                    }
                }
            }

            if (s.bite > 0) {
                s.bite -= dt;
                if (s.bite <= 0) s.el.classList.remove("is-biting");
            }

            var surge = 1 + 0.16 * Math.sin(s.phase * 0.5 + s.surge);
            var wantVx = s.dir * s.cruise * boost * surge;
            s.vx += (wantVx - s.vx) * (1 - Math.exp(-dt * 2.4));
            var wantVy = (s.yTarget - s.y) * 1.5;
            wantVy = Math.max(-64, Math.min(64, wantVy));
            s.vy += (wantVy - s.vy) * (1 - Math.exp(-dt * 2.2));

            s.x += s.vx * dt;
            s.y += s.vy * dt;

            var bottomL = Math.max(top + 10, H - s.h - 12);
            if (s.y < top) { s.y = top; if (s.vy < 0) s.vy = 0; }
            if (s.y > bottomL) { s.y = bottomL; if (s.vy > 0) s.vy = 0; }

            // خرج من الشاشة؟ يرجع من الناحية التانية
            if (s.dir > 0 && s.x > W + 20) spawn(s, false);
            else if (s.dir < 0 && s.x < -s.w - 20) spawn(s, false);

            var speed = Math.sqrt(s.vx * s.vx + s.vy * s.vy);
            var freq = (s.role === "hunter" ? 0.9 + Math.min(1.6, speed / 90) : 0.8 + Math.min(2.0, speed / 60)) * s.wobble;
            s.phase += dt * TAU * freq;

            var want = Math.atan2(s.vy, Math.max(60, Math.abs(s.vx))) * 180 / Math.PI;
            want = Math.max(-16, Math.min(16, want)) * (s.flip === 1 ? -1 : 1);
            s.pitch += (want - s.pitch) * Math.min(1, dt * 2.4);
        }

        // ما فيش كائنين بيركبوا على بعض: بنفصلهم رأسياً
        for (var pass = 0; pass < 3; pass++) {
            for (var a = 0; a < sprites.length; a++) {
                for (var b = a + 1; b < sprites.length; b++) {
                    var A = sprites[a], B = sprites[b];
                    var ox = (A.w + B.w) / 2 + 16 - Math.abs((A.x + A.w / 2) - (B.x + B.w / 2));
                    var oy = (A.h + B.h) / 2 + 16 - Math.abs((A.y + A.h / 2) - (B.y + B.h / 2));
                    if (ox > 0 && oy > 0) {
                        var sign = (A.y + A.h / 2) < (B.y + B.h / 2) ? -1 : 1;
                        A.y += sign * oy * 0.34;
                        B.y -= sign * oy * 0.34;
                        var tl = topLimit();
                        var bl = Math.max(tl + 10, H - 12);
                        A.y = Math.min(Math.max(A.y, tl), bl - A.h);
                        B.y = Math.min(Math.max(B.y, tl), bl - B.h);
                    }
                }
            }
        }

        drawAll();
        schedule();
    }

    function schedule() {
        if (!raf) raf = window.requestAnimationFrame(step);
    }

    window.addEventListener("pointermove", function (e) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.on = true;
        pointer.t = performance.now();
    }, { passive: true });

    document.addEventListener("pointerleave", function () {
        pointer.on = false;
    }, { passive: true });

    window.addEventListener("resize", measure);
    window.addEventListener("scroll", updateHeader, { passive: true });

    document.addEventListener("visibilitychange", function () {
        if (!document.hidden) { last = 0; schedule(); }
    });

    measure();
    if (reduce.matches) return;
    schedule();
})();
