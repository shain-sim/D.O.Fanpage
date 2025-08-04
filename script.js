// DOM이 로드된 후 실행
document.addEventListener('DOMContentLoaded', function() {
    
    // 네비게이션 스크롤 효과
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    // 스크롤 시 네비게이션 배경 변경
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
    
    // 햄버거 메뉴 토글
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // 스무스 스크롤
    const navLinks = document.querySelectorAll('.nav-menu a, .hero-buttons a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // 네비게이션 높이만큼 조정
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // 스크롤 인디케이터 클릭 이벤트
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            const aboutSection = document.querySelector('#about');
            if (aboutSection) {
                const offsetTop = aboutSection.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    }
    
    // 요소들이 화면에 나타날 때 애니메이션
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // 애니메이션을 적용할 요소들
    const animateElements = document.querySelectorAll('.about-content, .quotes-grid, .gallery-grid, .album-showcase');
    
    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
    
    // 명대사 카드 호버 효과
    const quoteCards = document.querySelectorAll('.quote-card');
    quoteCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // 갤러리 아이템 클릭 이벤트
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
    
    // 음악 재생 기능
    let currentAudio = null;
    let currentTrack = null;
    
    const tracks = {
        'bliss': {
            title: 'BLISS',
            duration: '3:45',
            url: '#' // 실제 음악 파일 URL로 교체
        },
        'warm-heart': {
            title: 'Warm Heart',
            duration: '4:12',
            url: '#'
        },
        'sunshine': {
            title: 'Sunshine',
            duration: '3:58',
            url: '#'
        },
        'serenity': {
            title: 'Serenity',
            duration: '4:25',
            url: '#'
        },
        'bloom': {
            title: 'Bloom',
            duration: '3:32',
            url: '#'
        }
    };
    
    // 트랙 클릭 이벤트
    const trackElements = document.querySelectorAll('.track');
    trackElements.forEach(track => {
        track.addEventListener('click', function() {
            const trackId = this.getAttribute('data-track');
            playTrack(trackId, this);
        });
    });
    
    // 전체 재생 버튼
    const playAllBtn = document.getElementById('play-all-btn');
    if (playAllBtn) {
        playAllBtn.addEventListener('click', function(e) {
            e.preventDefault();
            playAllTracks();
        });
    }
    
    // 내장 플레이어 기능
    function playTrack(trackId) {
        const player = document.getElementById('embedded-player');
        const iframe = document.getElementById('youtube-player');
        const trackTitle = document.getElementById('current-track-title');
        
        // 트랙별 YouTube URL 매핑
        const trackUrls = {
            'sing-along': 'https://www.youtube.com/embed/10jtg4-SNF4?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1',
            'nobody-knows-it': 'https://www.youtube.com/embed/IgywphLf1ps?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1',
            'playground': 'https://www.youtube.com/embed/FCMEBFQ3JX4?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1',
            'fit': 'https://www.youtube.com/embed/w8FVYR6Lgrc?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1',
            'gap': 'https://www.youtube.com/embed/FQ3VOY5c9Mc?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1',
            'tomorrow-to-you': 'https://www.youtube.com/embed/msGGfYVuBuc?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1',
            'like-me': 'https://www.youtube.com/embed/dRRjO82IbOA?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1',
            'memory-warmth': 'https://www.youtube.com/embed/_IFOS1Ndysw?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1',
            'us': 'https://www.youtube.com/embed/bqSah0cPM4M?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1',
            'love-means': 'https://www.youtube.com/embed/lINsxC4nJP0?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1'
        };
        
        const trackNames = {
            'sing-along': 'SING ALONG!',
            'nobody-knows-it': 'Nobody Knows It',
            'playground': '놀이터',
            'fit': 'Fit',
            'gap': '틈',
            'tomorrow-to-you': '내일을 너에게',
            'like-me': '나답게',
            'memory-warmth': '기억의 온기',
            'us': '우리',
            'love-means': '사랑한다는 건'
        };
        
        if (trackUrls[trackId]) {
            // 기존 iframe 제거 후 새로 생성하여 확실한 재생 보장
            const newIframe = document.createElement('iframe');
            newIframe.id = 'youtube-player';
            newIframe.src = trackUrls[trackId];
            newIframe.title = 'YouTube video player';
            newIframe.frameBorder = '0';
            newIframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
            newIframe.allowFullscreen = true;
            
            const wrapper = document.querySelector('.youtube-player-wrapper');
            wrapper.innerHTML = '';
            wrapper.appendChild(newIframe);
            
            // 트랙 제목 업데이트
            trackTitle.textContent = `현재 재생 중: ${trackNames[trackId]}`;
            
            // 플레이어 표시
            player.style.display = 'block';
            
            // 플레이어로 스크롤
            player.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // 트랙 하이라이트
            const allTracks = document.querySelectorAll('.track');
            allTracks.forEach(track => track.classList.remove('playing'));
            
            const currentTrack = document.querySelector(`[data-track="${trackId}"]`);
            if (currentTrack) {
                currentTrack.classList.add('playing');
            }
        }
    }

    function closePlayer() {
        const player = document.getElementById('embedded-player');
        const iframe = document.getElementById('youtube-player');
        
        // iframe src 제거하여 재생 중지
        iframe.src = '';
        
        // 플레이어 숨기기
        player.style.display = 'none';
        
        // 트랙 하이라이트 제거
        const allTracks = document.querySelectorAll('.track');
        allTracks.forEach(track => track.classList.remove('playing'));
    }
    
    function simulatePlayback(trackId) {
        const track = tracks[trackId];
        console.log(`🎵 재생 중: ${track.title} (${track.duration})`);
        
        // 3초 후 자동으로 다음 트랙으로 넘어가는 시뮬레이션
        setTimeout(() => {
            const trackElements = document.querySelectorAll('.track');
            const currentIndex = Array.from(trackElements).findIndex(el => el.getAttribute('data-track') === trackId);
            const nextIndex = (currentIndex + 1) % trackElements.length;
            const nextTrack = trackElements[nextIndex];
            const nextTrackId = nextTrack.getAttribute('data-track');
            
            playTrack(nextTrackId);
        }, 3000);
    }
    
    function playAllTracks() {
        const firstTrack = document.querySelector('.track[data-track="bliss"]');
        if (firstTrack) {
            playTrack('bliss');
        }
    }
    
    function showPlaybackStatus(title) {
        // 재생 상태를 화면에 표시
        const statusDiv = document.createElement('div');
        statusDiv.className = 'playback-status';
        statusDiv.innerHTML = `
            <i class="fas fa-music"></i>
            <span>재생 중: ${title}</span>
        `;
        statusDiv.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: rgba(229, 57, 53, 0.9);
            color: white;
            padding: 10px 20px;
            border-radius: 25px;
            font-size: 0.9rem;
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        
        // 기존 상태 표시 제거
        const existingStatus = document.querySelector('.playback-status');
        if (existingStatus) {
            existingStatus.remove();
        }
        
        document.body.appendChild(statusDiv);
        
        // 3초 후 자동 제거
        setTimeout(() => {
            if (statusDiv.parentNode) {
                statusDiv.remove();
            }
        }, 3000);
    }
    
    // 볼륨 컨트롤
    const volumeSlider = document.getElementById('volume-slider');
    if (volumeSlider) {
        volumeSlider.addEventListener('input', function() {
            const volume = this.value / 100;
            console.log(`🔊 볼륨: ${Math.round(volume * 100)}%`);
            
            // 볼륨 아이콘 변경
            const volumeIcon = this.previousElementSibling;
            if (volume === 0) {
                volumeIcon.className = 'fas fa-volume-mute';
            } else if (volume < 0.5) {
                volumeIcon.className = 'fas fa-volume-down';
            } else {
                volumeIcon.className = 'fas fa-volume-up';
            }
        });
    }
    
    // 재생 상태 애니메이션
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes pulse {
            0%, 100% {
                transform: scale(1);
            }
            50% {
                transform: scale(1.05);
            }
        }
        
        .track.playing {
            animation: pulse 2s infinite;
        }
    `;
    document.head.appendChild(style);
    
    // 통계 카운터 애니메이션
    const stats = document.querySelectorAll('.stat h3');
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = target.textContent;
                
                // 숫자인 경우에만 카운터 애니메이션 적용
                if (!isNaN(finalValue)) {
                    let currentValue = 0;
                    const increment = finalValue / 50;
                    const timer = setInterval(() => {
                        currentValue += increment;
                        if (currentValue >= finalValue) {
                            target.textContent = finalValue;
                            clearInterval(timer);
                        } else {
                            target.textContent = Math.floor(currentValue);
                        }
                    }, 50);
                }
                statsObserver.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    
    stats.forEach(stat => {
        statsObserver.observe(stat);
    });
    
    // 배경 음악 효과 (선택적)
    const musicSection = document.querySelector('.music');
    if (musicSection) {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // 마우스 움직임에 따른 배경 음악 효과
        musicSection.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // 마우스 위치에 따른 시각적 효과
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const distanceX = (x - centerX) / centerX;
            const distanceY = (y - centerY) / centerY;
            
            // 배경 그라데이션 효과 (BLISS 테마에 맞게 조정)
            const hue1 = 45 + distanceX * 10; // 노란색 계열
            const hue2 = 25 + distanceY * 10;  // 주황색 계열
            this.style.background = `linear-gradient(135deg, 
                hsl(${hue1}, 90%, 60%) 0%, 
                hsl(${hue2}, 90%, 60%) 100%)`;
        });
    }
    
    // 푸터 소셜 링크 호버 효과
    const socialLinks = document.querySelectorAll('.social-links a');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2) rotate(5deg)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });
    
    // 페이지 로드 시 초기 애니메이션
    setTimeout(() => {
        const heroTitle = document.querySelector('.hero-title');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        const heroButtons = document.querySelector('.hero-buttons');
        
        if (heroTitle) {
            heroTitle.style.opacity = '0';
            heroTitle.style.transform = 'translateY(30px)';
            heroTitle.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            
            setTimeout(() => {
                heroTitle.style.opacity = '1';
                heroTitle.style.transform = 'translateY(0)';
            }, 300);
        }
        
        if (heroSubtitle) {
            heroSubtitle.style.opacity = '0';
            heroSubtitle.style.transform = 'translateY(30px)';
            heroSubtitle.style.transition = 'opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s';
            
            setTimeout(() => {
                heroSubtitle.style.opacity = '1';
                heroSubtitle.style.transform = 'translateY(0)';
            }, 500);
        }
        
        if (heroButtons) {
            heroButtons.style.opacity = '0';
            heroButtons.style.transform = 'translateY(30px)';
            heroButtons.style.transition = 'opacity 0.8s ease 0.4s, transform 0.8s ease 0.4s';
            
            setTimeout(() => {
                heroButtons.style.opacity = '1';
                heroButtons.style.transform = 'translateY(0)';
            }, 700);
        }
    }, 100);
    
    // 키보드 네비게이션 지원
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            // 모달이나 메뉴 닫기
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
    
    // 터치 디바이스 지원
    let touchStartY = 0;
    let touchEndY = 0;
    
    document.addEventListener('touchstart', function(e) {
        touchStartY = e.changedTouches[0].screenY;
    });
    
    document.addEventListener('touchend', function(e) {
        touchEndY = e.changedTouches[0].screenY;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartY - touchEndY;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // 위로 스와이프 - 다음 섹션으로
                scrollToNextSection();
            } else {
                // 아래로 스와이프 - 이전 섹션으로
                scrollToPreviousSection();
            }
        }
    }
    
    function scrollToNextSection() {
        const sections = document.querySelectorAll('section');
        const currentScroll = window.pageYOffset;
        
        for (let section of sections) {
            const sectionTop = section.offsetTop - 100;
            if (currentScroll < sectionTop) {
                window.scrollTo({
                    top: sectionTop,
                    behavior: 'smooth'
                });
                break;
            }
        }
    }
    
    function scrollToPreviousSection() {
        const sections = document.querySelectorAll('section');
        const currentScroll = window.pageYOffset;
        
        for (let i = sections.length - 1; i >= 0; i--) {
            const sectionTop = sections[i].offsetTop - 100;
            if (currentScroll > sectionTop) {
                window.scrollTo({
                    top: sectionTop,
                    behavior: 'smooth'
                });
                break;
            }
        }
    }
    
    // 성능 최적화를 위한 스크롤 쓰로틀링
    let ticking = false;
    
    function updateOnScroll() {
        // 스크롤 기반 애니메이션 업데이트
        ticking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateOnScroll);
            ticking = true;
        }
    });
    
    // 뮤직비디오 공유 기능
    const shareVideoBtn = document.getElementById('share-video');
    if (shareVideoBtn) {
        shareVideoBtn.addEventListener('click', function() {
            const videoUrl = 'https://www.youtube.com/watch?v=JESHGc9PXNg';
            const videoTitle = 'D.O. - BLISS Official Music Video';
            
            if (navigator.share) {
                navigator.share({
                    title: videoTitle,
                    text: '따뜻한 감성과 진정성 있는 음악으로 가득한 디오의 BLISS 뮤직비디오',
                    url: videoUrl
                });
            } else {
                // 클립보드에 복사
                navigator.clipboard.writeText(videoUrl).then(() => {
                    showNotification('링크가 클립보드에 복사되었습니다!');
                });
            }
        });
    }
    
    // 알림 표시 함수
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: rgba(229, 57, 53, 0.9);
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            font-size: 0.9rem;
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
    
    // 뮤직비디오 섹션 애니메이션
    const videoSection = document.querySelector('.music-video');
    if (videoSection) {
        const videoObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });
        
        videoSection.style.opacity = '0';
        videoSection.style.transform = 'translateY(30px)';
        videoSection.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        videoObserver.observe(videoSection);
    }
    
    // FILMOGRAPHY 섹션 애니메이션
    const filmographySection = document.querySelector('.filmography');
    if (filmographySection) {
        const filmographyObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const workItems = entry.target.querySelectorAll('.work-item');
                    workItems.forEach((item, index) => {
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                        }, index * 200);
                    });
                }
            });
        }, { threshold: 0.1 });
        
        const workItems = filmographySection.querySelectorAll('.work-item');
        workItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(30px)';
            item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        });
        
        filmographyObserver.observe(filmographySection);
    }
    
    // DISCOGRAPHY 섹션 애니메이션
    const discographySection = document.querySelector('.discography');
    if (discographySection) {
        const discographyObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const albumItems = entry.target.querySelectorAll('.album-item');
                    albumItems.forEach((item, index) => {
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                        }, index * 200);
                    });
                }
            });
        }, { threshold: 0.1 });
        
        const albumItems = discographySection.querySelectorAll('.album-item');
        albumItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(30px)';
            item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        });
        
        discographyObserver.observe(discographySection);
    }
    
    // Album card hover effects
    const albumCards = document.querySelectorAll('.album-card');
    
    albumCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Track item click effects
    const trackItems = document.querySelectorAll('.track-item');
    
    trackItems.forEach(item => {
        item.addEventListener('click', () => {
            const trackTitle = item.querySelector('.track-title').textContent;
            console.log(`Playing: ${trackTitle}`);
            
            // Add visual feedback
            item.style.background = 'rgba(253, 216, 53, 0.2)';
            setTimeout(() => {
                item.style.background = '';
            }, 500);
        });
    });
    
    // DISCOGRAPHY 트랙 재생 함수
    function playDiscographyTrack(trackId) {
        const player = document.getElementById('embedded-player');
        const iframe = document.getElementById('youtube-player');
        const trackTitle = document.getElementById('current-track-title');
        
        // DISCOGRAPHY 트랙별 YouTube URL 매핑
        const discographyTrackUrls = {
            'thats-okay': 'https://www.youtube.com/embed/j2aQ_NqeTNw?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1',
            'somebody': 'https://www.youtube.com/embed/jNYVbmVIP4A?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1',
            'wonder': 'https://www.youtube.com/embed/1cp6Oq1Zm34?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1',
            'i-do': 'https://www.youtube.com/embed/5vmJ_wq2NeA?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1',
            'lost': 'https://www.youtube.com/embed/2vYnl0RHu2g?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1',
            'ordinary-days': 'https://www.youtube.com/embed/Q7F09kpl5ec?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1',
            'the-view': 'https://www.youtube.com/embed/ANLjX94ICa0?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1'
        };
        
        const discographyTrackNames = {
            'thats-okay': '괜찮아도 괜찮아 (That\'s okay)',
            'somebody': 'Somebody',
            'wonder': '기적',
            'i-do': '별 떨어진다',
            'lost': 'Lost',
            'ordinary-days': '내일의 우리',
            'the-view': 'The View'
        };
        
        // D.O. 무대 모음 YouTube URL 매핑
        const performanceUrls = {
            'bliss-live': 'https://www.youtube.com/embed/JESHGc9PXNg?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1',
            'somebody-live': 'https://www.youtube.com/embed/jNYVbmVIP4A?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1',
            'thats-okay-live': 'https://www.youtube.com/embed/iD7wekhUE7I?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1',
            'acoustic-special': 'https://www.youtube.com/embed/2vYnl0RHu2g?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1',
            'duet-special': 'https://www.youtube.com/embed/1cp6Oq1Zm34?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1',
            'fan-meeting': 'https://www.youtube.com/embed/5vmJ_wq2NeA?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1'
        };
        
        const performanceNames = {
            'bliss-live': 'BLISS 라이브',
            'somebody-live': 'Somebody 라이브',
            'thats-okay-live': '괜찮아도 괜찮아 (That\'s okay) -디오 [더 시즌즈-악뮤의 오날오밤] | KBS 230922 방송',
            'acoustic-special': '어쿠스틱 특별 무대',
            'duet-special': '듀엣 특별 무대',
            'fan-meeting': '팬미팅 특별 무대'
        };
        
        // 도경수 토크 모음집 YouTube URL 매핑
        const talkUrls = {
            'bliss-interview': 'https://www.youtube.com/embed/JESHGc9PXNg?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1',
            'moon-interview': 'https://www.youtube.com/embed/dfzANZ9V2oM?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1',
            'acting-interview': 'https://www.youtube.com/embed/jNYVbmVIP4A?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1',
            'music-interview': 'https://www.youtube.com/embed/j2aQ_NqeTNw?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1',
            'variety-talk': 'https://www.youtube.com/embed/CUzJFn4Ei68?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1',
            'fan-talk': 'https://www.youtube.com/embed/CUzJFn4Ei68?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1',
            'behind-talk': 'https://www.youtube.com/embed/2vYnl0RHu2g?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1'
        };
        
        const talkNames = {
            'bliss-interview': 'BLISS 앨범 인터뷰',
            'moon-interview': '흑설공됴 도경수가 달에 갔다고? 어깨뽕 우주인 드레스 입고 갔나됴? | 더 문 (The Moon) | 본인등판 | Look Me Up | EXO(엑소) | 디오(D.O.)',
            'acting-interview': '연기 인터뷰',
            'music-interview': '음악 인터뷰',
            'variety-talk': '예능 토크쇼 출연',
            'fan-talk': '[#동네스타K3] 시키는 거 다 하는 열린 가슴 도경수 오우예 씨몬♬ (ft. 의사가운, 도수치료) | EP. 23 엑소 디오',
            'behind-talk': '비하인드 스토리'
        };
        
        if (discographyTrackUrls[trackId]) {
            // 기존 iframe 제거 후 새로 생성하여 확실한 재생 보장
            const newIframe = document.createElement('iframe');
            newIframe.id = 'youtube-player';
            newIframe.src = discographyTrackUrls[trackId];
            newIframe.title = 'YouTube video player';
            newIframe.frameBorder = '0';
            newIframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
            newIframe.allowFullscreen = true;
            
            const wrapper = document.querySelector('.youtube-player-wrapper');
            wrapper.innerHTML = '';
            wrapper.appendChild(newIframe);
            
            // 트랙 제목 업데이트
            trackTitle.textContent = `현재 재생 중: ${discographyTrackNames[trackId]}`;
            
            // 플레이어 표시
            player.style.display = 'block';
            
            // 플레이어로 스크롤
            player.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // 앨범 카드 하이라이트
            const allAlbumCards = document.querySelectorAll('.album-card');
            allAlbumCards.forEach(card => card.classList.remove('playing'));
            
            const currentAlbumCard = document.querySelector(`[onclick="playDiscographyTrack('${trackId}')"]`);
            if (currentAlbumCard) {
                currentAlbumCard.classList.add('playing');
            }
        }
    }
    
    // D.O. 무대 모음 재생 함수
    function playPerformance(performanceId) {
        const player = document.getElementById('embedded-player');
        const iframe = document.getElementById('youtube-player');
        const titleElement = document.getElementById('current-track-title');
        
        if (performanceUrls[performanceId]) {
            // 기존 iframe 제거 후 새로 생성하여 확실한 재생 보장
            const newIframe = document.createElement('iframe');
            newIframe.id = 'youtube-player';
            newIframe.src = performanceUrls[performanceId];
            newIframe.title = 'YouTube video player';
            newIframe.frameBorder = '0';
            newIframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
            newIframe.allowFullscreen = true;
            
            const wrapper = document.querySelector('.youtube-player-wrapper');
            wrapper.innerHTML = '';
            wrapper.appendChild(newIframe);
            
            titleElement.textContent = `현재 재생 중: ${performanceNames[performanceId]}`;
            player.style.display = 'block';
            
            // 스크롤을 플레이어로 이동
            player.scrollIntoView({ behavior: 'smooth' });
        }
    }
    
    // 도경수 토크 모음집 재생 함수
    function playTalk(talkId) {
        const player = document.getElementById('embedded-player');
        const iframe = document.getElementById('youtube-player');
        const titleElement = document.getElementById('current-track-title');
        
        if (talkUrls[talkId]) {
            // 기존 iframe 제거 후 새로 생성하여 확실한 재생 보장
            const newIframe = document.createElement('iframe');
            newIframe.id = 'youtube-player';
            newIframe.src = talkUrls[talkId];
            newIframe.title = 'YouTube video player';
            newIframe.frameBorder = '0';
            newIframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
            newIframe.allowFullscreen = true;
            
            const wrapper = document.querySelector('.youtube-player-wrapper');
            wrapper.innerHTML = '';
            wrapper.appendChild(newIframe);
            
            titleElement.textContent = `현재 재생 중: ${talkNames[talkId]}`;
            player.style.display = 'block';
            
            // 스크롤을 플레이어로 이동
            player.scrollIntoView({ behavior: 'smooth' });
        }
    }
    
    console.log('D.O. 팬페이지가 성공적으로 로드되었습니다! 🎵');
}); 