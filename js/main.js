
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

// محرك السباحة: القرش بيصطاد السمك والماوس، والسمك بيهرب من القرش ومن الماوس، والسلحفاة بتسبح لوحدها
(function () {
    var nodes = document.querySelectorAll(".swimmer");
    if (!nodes.length) return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    var W = window.innerWidth;
    var H = window.innerHeight;
    var pointer = { x: -9999, y: -9999, on: false, t: -99999 };
    var sprites = [];
    var keepout = null;
    var last = 0;
    var raf = 0;
    var TAU = Math.PI * 2;

    // مناطق ممنوعة: الهيدر واللوجو، وعمود الكلام، وصورة الدكتور
    var keepouts = [];
    var headerBox = null;

    function updateKeepouts() {
        var list = [];
        var els = document.querySelectorAll("header, .div_Text, .div_text, .div_img");
        for (var i = 0; i < els.length; i++) {
            var b = els[i].getBoundingClientRect();
            if (b.width < 40 || b.height < 20) continue;
            if (b.bottom < -40 || b.top > H + 40) continue;
            list.push({ x0: b.left - 16, y0: b.top - 16, x1: b.right + 16, y1: b.bottom + 16 });
        }
        keepouts = list;
        var hb = document.querySelector("header");
        headerBox = hb ? hb.getBoundingClientRect() : null;
    }

    function insideKeepout(cx, cy) {
        for (var i = 0; i < keepouts.length; i++) {
            var k = keepouts[i];
            if (cx > k.x0 && cx < k.x1 && cy > k.y0 && cy < k.y1) return true;
        }
        return false;
    }

    // قوة دفع بعيد عن المناطق الممنوعة، ناعمة عشان مايتعلقوش على الحدود
    function keepoutForce(s) {
        var cx = s.x + s.w / 2;
        var cy = s.y + s.h / 2;
        var fx = 0, fy = 0;
        for (var i = 0; i < keepouts.length; i++) {
            var k = keepouts[i];
            var x0 = k.x0 - s.w * 0.35, x1 = k.x1 + s.w * 0.35;
            var y0 = k.y0 - s.h * 0.35, y1 = k.y1 + s.h * 0.35;
            if (cx > x0 && cx < x1 && cy > y0 && cy < y1) {
                var dl = cx - x0, dr = x1 - cx, dt = cy - y0, db = y1 - cy;
                var m = Math.min(dl, dr, dt, db);
                if (m === dl) fx -= 1;
                else if (m === dr) fx += 1;
                else if (m === dt) fy -= 1;
                else fy += 1;
            }
        }
        return [fx, fy];
    }

    function clamp(s) {
        s.x = Math.min(Math.max(s.x, -s.w * 0.2), Math.max(-s.w * 0.2, W - s.w * 0.8));
        s.y = Math.min(Math.max(s.y, -s.h * 0.2), Math.max(-s.h * 0.2, H - s.h * 0.8));
    }

    function wander(s) {
        var pad = 80;
        for (var t = 0; t < 8; t++) {
            s.tx = pad + Math.random() * Math.max(20, W - s.w - 2 * pad);
            s.ty = pad + Math.random() * Math.max(20, H - s.h - 2 * pad);
            if (!insideKeepout(s.tx + s.w / 2, s.ty + s.h / 2)) break;
        }
        s.wait = s.dwell + Math.random() * 1.6;
    }

    function draw(s) {
        var speed = Math.sqrt(s.vx * s.vx + s.vy * s.vy);
        var bob = Math.sin(s.phase) * (s.role === "hunter" ? 1.5 : 2.0);
        s.el.style.transform = "translate3d(" + s.x.toFixed(1) + "px," + (s.y + bob).toFixed(1) + "px,0) rotate(" + s.pitch.toFixed(2) + "deg)";
        if (s.flipEl) s.flipEl.style.transform = "scaleX(" + s.flip + ")";
        for (var i = 0; i < s.parts.length; i++) {
            var p = s.parts[i];
            var amp = p.amp;
            if (p.grow) amp = amp * (1 + Math.min(0.6, speed / 260));
            p.el.style.transform = "rotate(" + (Math.sin(s.phase + p.phase) * amp).toFixed(2) + "deg)";
        }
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
        var s = {
            el: el,
            role: el.getAttribute("data-role") || "wander",
            flipEl: el.querySelector(".swim-flip"),
            biteEl: el.querySelector(".shark-bite"),
            parts: parts,
            x: W * (0.16 + 0.19 * i),
            y: H * (0.2 + 0.15 * i),
            vx: 0, vy: 0, tx: 0, ty: 0,
            w: el.offsetWidth || 250,
            h: el.offsetHeight || 100,
            wait: 0.3 * i,
            alert: 0,
            bite: 0,
            cool: 0,
            flip: 1,
            pitch: 0,
            speedMul: 0.8 + Math.random() * 0.5,
            wobble: 0.65 + Math.random() * 0.9,
            turnK: 1.7 + Math.random() * 1.5,
            fleeR: 290 + Math.random() * 90,
            bias: Math.random() < 0.5 ? -1 : 1,
            dwell: 0.3 + Math.random() * 1.6,
            phase: Math.random() * TAU
        };
        s.tx = s.x;
        s.ty = s.y;
        sprites.push(s);
    }

    function measure() {
        updateKeepouts();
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
        // الماوس بيخوّف بس وهو بيتحرك، ولما يسكن السمك بيرجع يسبح طبيعي
        var pointerLive = pointer.on && (now - pointer.t) < 1500;

        for (var i = 0; i < sprites.length; i++) {
            var s = sprites[i];
            var cx = s.x + s.w / 2;
            var cy = s.y + s.h / 2;
            var j, o, dx, dy, d, wgt;
            var gd0 = Math.sqrt((s.tx - s.x) * (s.tx - s.x) + (s.ty - s.y) * (s.ty - s.y));

            if (s.cool > 0) s.cool -= dt;
            if (s.alert > 0) s.alert -= dt;

            if (s.role === "hunter") {
                var target = null;
                var best = 1e9;
                for (j = 0; j < sprites.length; j++) {
                    o = sprites[j];
                    if (o.role !== "prey") continue;
                    dx = (o.x + o.w / 2) - cx;
                    dy = (o.y + o.h / 2) - cy;
                    d = Math.sqrt(dx * dx + dy * dy);
                    if (d < best) { best = d; target = o; }
                }
                var rad = s.pitch * Math.PI / 180;
                var nx = cx + (s.flip * -Math.cos(rad)) * (s.w / 2 - s.h * 0.18);
                var ny = cy + (-Math.sin(rad)) * (s.w / 2 - s.h * 0.18);
                var biteRange = Math.max(46, s.h * 0.85);

                if (target && best < 1100 && s.cool <= 0) {
                    var tx = target.x + target.w / 2;
                    var ty = target.y + target.h / 2;
                    s.tx = tx - s.w / 2;
                    s.ty = ty - s.h / 2;
                    s.wait = 0;
                    var fdx = tx - nx, fdy = ty - ny;
                    var fd = Math.sqrt(fdx * fdx + fdy * fdy) || 1;
                    if (fd < biteRange) {
                        if (s.biteEl) {
                            s.biteEl.classList.add("is-biting");
                            s.el.classList.add("is-biting");
                        }
                        s.bite = 0.42;
                        s.cool = 1.2;
                        s.vx = (-fdx / fd) * 210;
                        s.vy = (-fdy / fd) * 210;
                        s.tx = s.x - (fdx / fd) * 340;
                        s.ty = s.y - (fdy / fd) * 340;
                        s.wait = 0.5;
                        target.alert = 1.1;
                        target.vx = (fdx / fd) * 300;
                        target.vy = (fdy / fd) * 300;
                    }
                } else if (pointerLive && s.cool <= 0) {
                    var pdx = pointer.x - nx;
                    var pdy = pointer.y - ny;
                    var pd = Math.sqrt(pdx * pdx + pdy * pdy) || 1;
                    s.tx = pointer.x - s.w / 2;
                    s.ty = pointer.y - s.h / 2;
                    s.wait = 0;
                    if (pd < biteRange) {
                        if (s.biteEl) s.el.classList.add("is-biting");
                        s.bite = 0.42;
                        s.cool = 1.1;
                        s.vx = (-pdx / pd) * 240;
                        s.vy = (-pdy / pd) * 240;
                        s.tx = s.x - (pdx / pd) * 380;
                        s.ty = s.y - (pdy / pd) * 380;
                        s.wait = 0.45;
                    }
                } else if (s.cool <= 0 && s.wait <= 0 && gd0 < 26) {
                    wander(s);
                }
            } else if (s.role === "prey") {
                var rx = 0, ry = 0, threat = 0;
                for (j = 0; j < sprites.length; j++) {
                    o = sprites[j];
                    if (o.role !== "hunter") continue;
                    dx = cx - (o.x + o.w / 2);
                    dy = cy - (o.y + o.h / 2);
                    d = Math.sqrt(dx * dx + dy * dy) || 1;
                    if (d < s.fleeR) {
                        wgt = (s.fleeR - d) / s.fleeR;
                        rx += (dx / d) * wgt;
                        ry += (dy / d) * wgt;
                        if (wgt > threat) threat = wgt;
                    }
                }
                for (j = 0; j < sprites.length; j++) {
                    o = sprites[j];
                    if (o === s || o.role !== "prey") continue;
                    dx = cx - (o.x + o.w / 2);
                    dy = cy - (o.y + o.h / 2);
                    d = Math.sqrt(dx * dx + dy * dy) || 1;
                    if (d < 150) {
                        wgt = (150 - d) / 150 * 0.9;
                        rx += (dx / d) * wgt;
                        ry += (dy / d) * wgt;
                    }
                }
                if (pointerLive) {
                    dx = cx - pointer.x;
                    dy = cy - pointer.y;
                    d = Math.sqrt(dx * dx + dy * dy) || 1;
                    if (d < 230) {
                        wgt = (230 - d) / 230;
                        rx += (dx / d) * wgt * 1.4;
                        ry += (dy / d) * wgt * 1.4;
                        if (wgt > threat) threat = wgt;
                    }
                }
                if (threat > 0.04) {
                    var rm = Math.sqrt(rx * rx + ry * ry) || 1;
                    // كل سمكة بتاخد زاوية هروبها هي، فمش بيهربوا كلهم في نفس الخط
                    var esc = s.bias * (0.55 + 0.3 * Math.sin(s.phase * 0.6 + s.bias));
                    var ux = (rx / rm) * Math.cos(esc) - (ry / rm) * Math.sin(esc);
                    var uy = (rx / rm) * Math.sin(esc) + (ry / rm) * Math.cos(esc);
                    var pad2 = 46;
                    var ex = s.x + ux * 460 - uy * 90 * s.bias;
                    var ey = s.y + uy * 460 + ux * 90 * s.bias;
                    s.tx = Math.min(Math.max(ex, pad2), Math.max(pad2, W - s.w - pad2));
                    s.ty = Math.min(Math.max(ey, pad2), Math.max(pad2, H - s.h - pad2));
                    s.wait = 0;
                    s.alert = Math.max(s.alert, 0.5);
                } else if (s.alert <= 0 && s.wait <= 0 && gd0 < 26) {
                    wander(s);
                }
            } else if (s.wait <= 0 && gd0 < 26) {
                wander(s);
            }

            if (s.bite > 0) {
                s.bite -= dt;
                if (s.bite <= 0) s.el.classList.remove("is-biting");
            }

            if (s.tx < -s.w || s.tx > W || s.ty < -s.h || s.ty > H) wander(s);
            var kf = keepoutForce(s);
            if (kf[0] || kf[1]) {
                s.vx += kf[0] * 520 * dt;
                s.vy += kf[1] * 520 * dt;
            }

            var gx = s.tx - s.x;
            var gy = s.ty - s.y;
            var gd = Math.sqrt(gx * gx + gy * gy);
            var maxv = (s.role === "hunter" ? (s.cool > 0 ? 165 : 235) : (s.role === "prey" ? (s.alert > 0 ? 300 : 95) : 62)) * s.speedMul;
            var k2 = 1 - Math.exp(-dt * s.turnK * (s.role === "prey" && s.alert > 0 ? 1.8 : 1));

            if (s.wait > 0) {
                s.wait -= dt;
                s.vx += (0 - s.vx) * Math.min(1, dt * 3);
                s.vy += (0 - s.vy) * Math.min(1, dt * 3);
            } else if (gd > 4) {
                s.vx += ((gx / gd) * maxv - s.vx) * k2;
                s.vy += ((gy / gd) * maxv - s.vy) * k2;
            }

            s.x += s.vx * dt;
            s.y += s.vy * dt;
            clamp(s);
            var moved = Math.abs(s.x - (s.px || 0)) + Math.abs(s.y - (s.py || 0));
            s.px = s.x; s.py = s.y;
            if (moved < 0.8 && gd0 > 26) s.stillT = (s.stillT || 0) + dt; else s.stillT = 0;
            if (s.stillT > 1.5) { wander(s); s.stillT = 0; }

            var speed = Math.sqrt(s.vx * s.vx + s.vy * s.vy);
            var freq = (s.role === "hunter" ? 0.8 + Math.min(1.7, speed / 130) : 0.7 + Math.min(2.1, speed / 90)) * s.wobble;
            s.phase += dt * TAU * freq;

            if (Math.abs(s.vx) > 12) s.flip = s.vx < 0 ? 1 : -1;
            var want = Math.atan2(s.vy, Math.max(45, Math.abs(s.vx))) * 180 / Math.PI;
            want = Math.max(-22, Math.min(22, want)) * (s.flip === 1 ? -1 : 1);
            s.pitch += (want - s.pitch) * Math.min(1, dt * 2.6);
        }

        // مفيش كائنين بيركبوا على بعض أو بيعدّوا من خلال بعض
        var gap = 20;
        for (var pass = 0; pass < 2; pass++) {
            for (var a = 0; a < sprites.length; a++) {
                for (var b2 = a + 1; b2 < sprites.length; b2++) {
                    var A = sprites[a], B = sprites[b2];
                    var dxc = (A.x + A.w / 2) - (B.x + B.w / 2);
                    var dyc = (A.y + A.h / 2) - (B.y + B.h / 2);
                    var ox = (A.w + B.w) / 2 + gap - Math.abs(dxc);
                    var oy = (A.h + B.h) / 2 + gap - Math.abs(dyc);
                    if (ox > 0 && oy > 0) {
                        if (ox < oy) {
                            var sh = (dxc < 0 ? -1 : 1) * ox * 0.35;
                            A.x += sh; B.x -= sh;
                        } else {
                            var sv = (dyc < 0 ? -1 : 1) * oy * 0.35;
                            A.y += sv; B.y -= sv;
                        }
                    }
                }
            }
        }
        for (var pass2 = 0; pass2 < 2; pass2++) {
            for (var q = 0; q < sprites.length; q++) {
                var Q = sprites[q];
                if (headerBox && headerBox.height > 10) {
                    var top = headerBox.bottom + 6;
                    if (Q.y < top && Q.y + Q.h > headerBox.top) {
                        Q.y = top;
                        if (Q.vy < 0) Q.vy = 0;
                    }
                }
                for (var r = 0; r < keepouts.length; r++) {
                    var K = keepouts[r];
                    if (headerBox && Math.abs(K.y0 - (headerBox.top - 16)) < 2) continue;
                    var ox2 = Math.min(Q.x + Q.w, K.x1) - Math.max(Q.x, K.x0);
                    var oy2 = Math.min(Q.y + Q.h, K.y1) - Math.max(Q.y, K.y0);
                    if (ox2 > 0 && oy2 > 0) {
                        if (ox2 < oy2) {
                            Q.x += (Q.x + Q.w / 2 < (K.x0 + K.x1) / 2 ? -1 : 1) * ox2 * 0.3;
                        } else {
                            Q.y += (Q.y + Q.h / 2 < (K.y0 + K.y1) / 2 ? -1 : 1) * oy2 * 0.3;
                        }
                    }
                }
            }
        }
        for (var d2 = 0; d2 < sprites.length; d2++) {
            clamp(sprites[d2]);
            draw(sprites[d2]);
        }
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
    window.addEventListener("scroll", updateKeepouts, { passive: true });

    document.addEventListener("visibilitychange", function () {
        if (!document.hidden) { last = 0; schedule(); }
    });

    measure();
    if (reduce.matches) return;
    schedule();
})();
