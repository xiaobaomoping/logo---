document.addEventListener('DOMContentLoaded', function() {
    const eyes = document.querySelectorAll('.diamond-eye');
    const faceContainer = document.getElementById('faceContainer');
    
    document.addEventListener('mousemove', function(e) {
        const containerRect = faceContainer.getBoundingClientRect();
        const containerCenterX = containerRect.left + containerRect.width / 2;
        const containerCenterY = containerRect.top + containerRect.height / 2;
        
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        
        eyes.forEach((eye, index) => {
            // 计算鼠标相对于容器中心的偏移
            const deltaX = mouseX - containerCenterX;
            const deltaY = mouseY - containerCenterY;
            
            // 限制移动范围
            const maxOffset = 2; // 调整偏移量以适应SVG缩放
            const offsetX = Math.max(-maxOffset, Math.min(maxOffset, deltaX / 50));
            const offsetY = Math.max(-maxOffset, Math.min(maxOffset, deltaY / 50));
            
            // 应用变换：保持菱形形状，添加位移
            eye.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
        });
    });
});