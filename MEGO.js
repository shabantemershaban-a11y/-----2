<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>موقعي الشخصي | MEGO اليوتيوبر</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;900&display=swap" rel="stylesheet">
    <style>
        :root {
            --neon-pink: #ff2a6d;
            --neon-blue: #05d9e8;
            --neon-purple: #d300c5;
            --neon-green: #00ff87;
            --neon-yellow: #f9f002;
            --text-color: #fff;
            --bg-dark: #0d0221;
            --card-bg: rgba(13, 2, 33, 0.8);
            --shadow: 0 0 10px var(--neon-blue), 0 0 20px var(--neon-pink);
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Tajawal', sans-serif;
            background: var(--bg-dark);
            color: var(--text-color);
            min-height: 100vh;
            overflow-x: hidden;
            background-image: 
                radial-gradient(circle at 20% 30%, var(--neon-purple) 0%, transparent 25%),
                radial-gradient(circle at 80% 70%, var(--neon-blue) 0%, transparent 25%),
                radial-gradient(circle at 30% 80%, var(--neon-pink) 0%, transparent 20%);
            background-attachment: fixed;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
            position: relative;
            z-index: 1;
        }

        header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px 0;
            position: relative;
        }

        .logo {
            font-size: 2rem;
            font-weight: 900;
            background: linear-gradient(45deg, var(--neon-pink), var(--neon-blue));
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            text-shadow: 0 0 5px rgba(255, 42, 109, 0.3);
        }

        .theme-toggle {
            background: transparent;
            border: 2px solid var(--neon-blue);
            width: 50px;
            height: 50px;
            border-radius: 50%;
            cursor: pointer;
            box-shadow: 0 0 10px var(--neon-blue);
            font-size: 20px;
            color: var(--neon-blue);
            transition: all 0.3s;
        }

        .theme-toggle:hover {
            box-shadow: 0 0 15px var(--neon-blue), 0 0 25px var(--neon-blue);
            transform: scale(1.1);
        }

        .profile-card {
            background: var(--card-bg);
            border-radius: 20px;
            padding: 40px;
            box-shadow: var(--shadow);
            text-align: center;
            max-width: 900px;
            margin: 50px auto;
            position: relative;
            border: 1px solid var(--neon-blue);
            backdrop-filter: blur(10px);
            overflow: hidden;
        }

        .profile-card::before {
            content: '';
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: linear-gradient(
                to bottom right,
                transparent, transparent, transparent,
                var(--neon-blue), transparent, transparent
            );
            transform: rotate(30deg);
            animation: shine 6s infinite;
            opacity: 0.3;
        }

        @keyframes shine {
            0% { transform: rotate(30deg) translate(-10%, -10%); }
            100% { transform: rotate(30deg) translate(10%, 10%); }
        }

        .profile-img-container {
            position: relative;
            display: inline-block;
            margin-bottom: 30px;
        }

        .profile-img {
            width: 200px;
            height: 200px;
            border-radius: 50%;
            object-fit: cover;
            border: 5px solid var(--neon-blue);
            box-shadow: 0 0 20px var(--neon-blue), 0 0 40px var(--neon-pink);
            position: relative;
            z-index: 1;
            transition: transform 0.5s;
        }

        .profile-img:hover {
            transform: scale(1.05) rotate(5deg);
        }

        .profile-img-container::after {
            content: '';
            position: absolute;
            top: -10px;
            left: -10px;
            right: -10px;
            bottom: -10px;
            border-radius: 50%;
            border: 2px dashed var(--neon-pink);
            animation: spin 20s linear infinite;
            z-index: 0;
        }

        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        h1 {
            font-size: 3rem;
            margin-bottom: 15px;
            background: linear-gradient(45deg, var(--neon-pink), var(--neon-yellow), var(--neon-blue));
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            text-shadow: 0 0 10px rgba(255, 42, 109, 0.3);
            letter-spacing: 2px;
        }

        .title {
            font-size: 1.5rem;
            margin-bottom: 30px;
            color: var(--neon-green);
            text-shadow: 0 0 5px var(--neon-green);
        }

        .bio {
            line-height: 2;
            margin-bottom: 40px;
            font-size: 1.1rem;
            position: relative;
        }

        .bio::after {
            content: '';
            display: block;
            width: 50%;
            height: 2px;
            background: linear-gradient(to right, transparent, var(--neon-purple), transparent);
            margin: 20px auto;
        }

        .social-links {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 20px;
            margin-top: 40px;
        }

        .social-btn {
            display: flex;
            align-items: center;
            background: rgba(0, 0, 0, 0.3);
            color: white;
            padding: 15px 30px;
            border-radius: 50px;
            text-decoration: none;
            font-weight: bold;
            border: 1px solid;
            position: relative;
            overflow: hidden;
            transition: all 0.3s;
            min-width: 200px;
            justify-content: center;
            box-shadow: 0 0 10px currentColor;
        }

        .social-btn::before {
            content: '';
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: linear-gradient(
                to bottom right,
                transparent, transparent, transparent,
                currentColor, transparent, transparent
            );
            transform: rotate(30deg);
            opacity: 0;
            transition: all 0.5s;
        }

        .social-btn:hover::before {
            opacity: 0.3;
            animation: shine 3s infinite;
        }

        .social-btn:hover {
            transform: translateY(-5px);
            box-shadow: 0 0 20px currentColor;
        }

        .social-btn i {
            margin-left: 10px;
            font-size: 1.5rem;
        }

        .whatsapp { 
            color: var(--neon-green);
            border-color: var(--neon-green);
        }
        
        .youtube { 
            color: var(--neon-pink);
            border-color: var(--neon-pink);
        }
        
        .phone { 
            color: var(--neon-blue);
            border-color: var(--neon-blue);
        }
        
        .group { 
            color: var(--neon-yellow);
            border-color: var(--neon-yellow);
        }

        .anime-shapes {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 0;
            overflow: hidden;
        }

        .shape {
            position: absolute;
            opacity: 0.1;
            animation: float 15s infinite linear;
        }

        @keyframes float {
            0% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-100px) rotate(180deg); }
            100% { transform: translateY(0) rotate(360deg); }
        }

        .shape:nth-child(1) {
            top: 10%;
            left: 10%;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: var(--neon-pink);
            animation-duration: 20s;
        }

        .shape:nth-child(2) {
            top: 70%;
            left: 80%;
            width: 80px;
            height: 80px;
            border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
            background: var(--neon-blue);
            animation-duration: 25s;
        }

        .shape:nth-child(3) {
            top: 30%;
            left: 60%;
            width: 60px;
            height: 60px;
            border-radius: 50%;
            background: var(--neon-purple);
            animation-duration: 18s;
        }

        .shape:nth-child(4) {
            top: 80%;
            left: 20%;
            width: 40px;
            height: 40px;
            border-radius: 20% 80% 80% 20% / 20% 20% 80% 80%;
            background: var(--neon-green);
            animation-duration: 22s;
        }

        footer {
            text-align: center;
            padding: 30px;
            margin-top: 60px;
            color: var(--neon-blue);
            position: relative;
        }

        footer::before {
            content: '';
            display: block;
            width: 50%;
            height: 1px;
            background: linear-gradient(to right, transparent, var(--neon-blue), transparent);
            margin: 0 auto 20px;
        }
        
        .footer-links {
            display: flex;
            justify-content: center;
            gap: 20px;
            margin-top: 10px;
            flex-wrap: wrap;
        }
        
        .footer-link {
            color: var(--neon-green);
            text-decoration: none;
            transition: all 0.3s;
        }
        
        .footer-link:hover {
            text-shadow: 0 0 10px var(--neon-green);
        }

        @media (max-width: 768px) {
            .profile-card {
                padding: 30px 20px;
            }
            
            h1 {
                font-size: 2rem;
            }
            
            .title {
                font-size: 1.2rem;
            }
            
            .social-links {
                flex-direction: column;
                align-items: center;
            }
            
            .social-btn {
                width: 100%;
            }
            
            .profile-img {
                width: 150px;
                height: 150px;
            }
            
            .footer-links {
                flex-direction: column;
                align-items: center;
            }
        }
    </style>
</head>
<body>
    <div class="anime-shapes">
        <div class="shape"></div>
        <div class="shape"></div>
        <div class="shape"></div>
        <div class="shape"></div>
    </div>

    <div class="container">
        <header>
            <div class="logo">MEGO اليوتيوبر</div>
            <button class="theme-toggle" id="themeToggle">
                <i class="fas fa-moon"></i>
            </button>
        </header>

        <div class="profile-card">
            <div class="profile-img-container">
                <img src="https://files.catbox.moe/mvuhfq.jpg" alt="صورة المطور" class="profile-img">
            </div>
            <h1>𝐌 𝐄 𝐆 𝐎</h1>
            <p class="title">مطور الويب | MEGO اليوتيوبر</p>
            <p class="bio">
                مرحبًا بكم في عالمي البرمجي! أنا ميجو، مطور بوتات واتساب محترف، أبتكر أنظمة ذكية وحلول آلية تجعل تجربتك على واتساب أكثر قوة وسلاسة.
أعمل على دمج الكفاءة البرمجية مع واجهات استخدام مرنة لإنشاء بوتات استثنائية تلبي كل احتياجاتك.
يمكنكم التواصل معي عبر الوسائل المتاحة أدناه 👇
            </p>
            
            <div class="social-links">
                <a href="https://whatsapp.com/channel/0029Vb5W0G689inZjrb6Np1p" class="social-btn whatsapp">
                    قناة واتساب <i class="fab fa-whatsapp"></i>
                </a>
                
                <a href="https://youtube.com/channel/UCdZ6ZAeER-q2gPPpj5AdiZg?si=YBuAl1ywcEGrlwm6" class="social-btn youtube">
                    قناة يوتيوب <i class="fab fa-youtube"></i>
                </a>
                
                <a href="https://chat.whatsapp.com/CmURLJ5YUEz84LtEHvJLAv?mode=ac_t" class="social-btn group">
                    جروب البوت <i class="fas fa-robot"></i>
                </a>
                
                <a href="https://wa.me/201067286556" class="social-btn phone">
                    اتصل بالمطور <i class="fab fa-whatsapp"></i>
                </a>
            </div>
        </div>
    </div>

    <footer>
        &copy; 2025 جميع الحقوق محفوظة | تصميم MEGO اليوتيوبر
        <div class="footer-links">
            <a href="https://wa.me/201067286556" class="footer-link">لإنشاء موقع ويب احترافي اضعط هنا 👇🏻</a>
            <a href="https://wa.me/201067286556" class="footer-link">للتواصل</a>
        </div>
    </footer>

    <script>
        // تأثيرات إضافية
        document.addEventListener('DOMContentLoaded', () => {
            const buttons = document.querySelectorAll('.social-btn');
            
            buttons.forEach(button => {
                button.addEventListener('mousemove', (e) => {
                    const x = e.offsetX;
                    const y = e.offsetY;
                    const width = button.clientWidth;
                    const height = button.clientHeight;
                    
                    const moveX = ((x - width/2) / width) * 20;
                    const moveY = ((y - height/2) / height) * 20;
                    
                    button.style.transform = `translate(${moveX}px, ${moveY}px)`;
                });
                
                button.addEventListener('mouseleave', () => {
                    button.style.transform = '';
                });
            });
            
            // تأثير الكتابة للعنوان
            const title = document.querySelector('h1');
            const text = title.textContent;
            title.textContent = '';
            
            let i = 0;
            const typeWriter = () => {
                if (i < text.length) {
                    title.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 100);
                }
            };
            
            setTimeout(typeWriter, 1000);
        });
    </script>
</body>
</html>