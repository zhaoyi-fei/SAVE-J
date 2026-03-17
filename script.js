// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 获取左侧功能栏项目
    const sidebarItems = document.querySelectorAll('.sidebar-item');
    
    // 为每个侧边栏项目添加点击事件
    sidebarItems.forEach(item => {
        item.addEventListener('click', function() {
            // 移除所有项目的active类
            sidebarItems.forEach(i => i.classList.remove('active'));
            // 为当前点击的项目添加active类
            this.classList.add('active');
            
            // 获取当前项目对应的section
            const section = this.getAttribute('data-section');
            
            // 处理页面跳转
            if (section === 'bottle') {
                window.location.href = 'bottle.html';
            } else if (section === 'message-board') {
                window.location.href = 'message-board.html';
            } else if (section === 'home') {
                window.location.href = 'home.html';
            } else if (section === 'agent') {
                // 跳转到智能体页面
                window.location.href = 'agent.html';
            }
        });
    });
});