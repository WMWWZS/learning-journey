window.LINUX = {
  "start": [
    2026,
    12,
    13
  ],
  "target": "2027.03 投递 · 苏州",
  "modules": [
    {
      "id": "m1",
      "no": 1,
      "name": "Linux 基础命令",
      "tag": "P0",
      "lessons": 8,
      "done": 0,
      "desc": "虚拟机、目录、文件、文本三剑客"
    },
    {
      "id": "m2",
      "no": 2,
      "name": "账户权限与开发工具",
      "tag": "P0",
      "lessons": 8,
      "done": 0,
      "desc": "用户组、chmod、vim、gcc/gdb"
    },
    {
      "id": "m3",
      "no": 3,
      "name": "Makefile 与构建",
      "tag": "P0",
      "lessons": 8,
      "done": 0,
      "desc": "规则、静态库/共享库、Shell 调用"
    },
    {
      "id": "m4",
      "no": 4,
      "name": "设备与文件 IO",
      "tag": "P0",
      "lessons": 9,
      "done": 0,
      "desc": "open/read/write、随机访问、目录"
    },
    {
      "id": "m5",
      "no": 5,
      "name": "进程管理",
      "tag": "P0",
      "lessons": 7,
      "done": 0,
      "desc": "fork、exec、信号、僵尸进程"
    },
    {
      "id": "m6",
      "no": 6,
      "name": "IPC：管道与消息队列",
      "tag": "P0",
      "lessons": 8,
      "done": 0,
      "desc": "匿名/命名管道、消息队列"
    },
    {
      "id": "m7",
      "no": 7,
      "name": "IPC：共享内存与信号量",
      "tag": "P0",
      "lessons": 5,
      "done": 0,
      "desc": "mmap、sem、生产者消费者"
    },
    {
      "id": "m8",
      "no": 8,
      "name": "网络编程基础",
      "tag": "P0",
      "lessons": 5,
      "done": 0,
      "desc": "TCP/UDP、Socket 连接"
    },
    {
      "id": "m9",
      "no": 9,
      "name": "线程",
      "tag": "P0",
      "lessons": 6,
      "done": 0,
      "desc": "pthread、互斥锁、条件变量"
    },
    {
      "id": "m10",
      "no": 10,
      "name": "网络应用实战",
      "tag": "P0",
      "lessons": 6,
      "done": 0,
      "desc": "粘包、自定义协议、登录/群聊"
    },
    {
      "id": "m12",
      "no": 12,
      "name": "IO 复用",
      "tag": "P1",
      "lessons": 6,
      "done": 0,
      "desc": "select/poll/epoll、LT/ET"
    },
    {
      "id": "m13",
      "no": 13,
      "name": "线程池",
      "tag": "P1",
      "lessons": 5,
      "done": 0,
      "desc": "任务队列、线程池设计"
    },
    {
      "id": "m24",
      "no": 24,
      "name": "视觉采集与 RV1106",
      "tag": "P0",
      "lessons": 4,
      "done": 0,
      "desc": "相机采集、RKNPU2、端侧推理"
    },
    {
      "id": "m25",
      "no": 25,
      "name": "舌苔检测模型",
      "tag": "P1",
      "lessons": 3,
      "done": 0,
      "desc": "训练、ONNX 转换、部署"
    },
    {
      "id": "m26",
      "no": 26,
      "name": "Qt 串口终端",
      "tag": "P0",
      "lessons": 4,
      "done": 0,
      "desc": "协议设计、Qt 串口"
    },
    {
      "id": "m30",
      "no": 30,
      "name": "项目交付",
      "tag": "P1",
      "lessons": 3,
      "done": 0,
      "desc": "打包、发布、汇报"
    }
  ],
  "logs": [
    {
      "date": "2026-12-13",
      "title": "开始记录 Linux 学习",
      "tags": [
        "起点",
        "环境"
      ],
      "text": "建好这页，从命令和文件系统开始。以后每学一讲就点一个点，每天写一条记录。"
    }
  ],
  "commands": [
    {
      "cmd": "ls -alh",
      "desc": "列出全部文件（含隐藏），人类可读大小",
      "tag": "文件"
    },
    {
      "cmd": "cd -",
      "desc": "回到上一个目录",
      "tag": "文件"
    },
    {
      "cmd": "pwd",
      "desc": "显示当前路径",
      "tag": "文件"
    },
    {
      "cmd": "cp -r src dst",
      "desc": "递归复制目录",
      "tag": "文件"
    },
    {
      "cmd": "mv old new",
      "desc": "移动 / 重命名",
      "tag": "文件"
    },
    {
      "cmd": "rm -rf build/",
      "desc": "强制递归删除（慎用）",
      "tag": "文件"
    },
    {
      "cmd": "find . -name '*.c'",
      "desc": "按名字查找文件",
      "tag": "文件"
    },
    {
      "cmd": "tree -L 2",
      "desc": "两层目录树",
      "tag": "文件"
    },
    {
      "cmd": "grep -rn 'foo' .",
      "desc": "递归搜索内容并显示行号",
      "tag": "文本"
    },
    {
      "cmd": "sed -i 's/a/b/g' f.txt",
      "desc": "原地替换文本",
      "tag": "文本"
    },
    {
      "cmd": "awk '{print $1}' f.txt",
      "desc": "按列取值",
      "tag": "文本"
    },
    {
      "cmd": "tail -f app.log",
      "desc": "实时跟踪日志",
      "tag": "文本"
    },
    {
      "cmd": "sort | uniq -c",
      "desc": "排序去重并统计次数",
      "tag": "文本"
    },
    {
      "cmd": "wc -l f.txt",
      "desc": "统计行数",
      "tag": "文本"
    },
    {
      "cmd": "chmod 755 run.sh",
      "desc": "设置可执行权限",
      "tag": "权限"
    },
    {
      "cmd": "chown user:group f",
      "desc": "改属主与属组",
      "tag": "权限"
    },
    {
      "cmd": "umask",
      "desc": "查看默认权限掩码",
      "tag": "权限"
    },
    {
      "cmd": "ps aux",
      "desc": "查看所有进程",
      "tag": "进程"
    },
    {
      "cmd": "top -p PID",
      "desc": "看单进程资源占用",
      "tag": "进程"
    },
    {
      "cmd": "kill -9 PID",
      "desc": "强杀进程（先试 -15）",
      "tag": "进程"
    },
    {
      "cmd": "nohup ./app &",
      "desc": "后台运行并忽略挂断",
      "tag": "进程"
    },
    {
      "cmd": "ss -tlnp",
      "desc": "查看监听端口与进程",
      "tag": "网络"
    },
    {
      "cmd": "netstat -anp",
      "desc": "查看所有连接（老工具）",
      "tag": "网络"
    },
    {
      "cmd": "curl -I http://host",
      "desc": "只看响应头",
      "tag": "网络"
    },
    {
      "cmd": "ping -c 4 host",
      "desc": "连通性测试",
      "tag": "网络"
    },
    {
      "cmd": "df -h",
      "desc": "磁盘使用",
      "tag": "系统"
    },
    {
      "cmd": "free -h",
      "desc": "内存使用",
      "tag": "系统"
    },
    {
      "cmd": "du -sh *",
      "desc": "当前目录各项大小",
      "tag": "系统"
    },
    {
      "cmd": "gcc -g main.c -o app",
      "desc": "带调试信息编译",
      "tag": "开发"
    },
    {
      "cmd": "gdb ./app",
      "desc": "启动调试器",
      "tag": "开发"
    },
    {
      "cmd": "make -j4",
      "desc": "四线程并行构建",
      "tag": "开发"
    },
    {
      "cmd": "ldd ./app",
      "desc": "查看动态库依赖",
      "tag": "开发"
    }
  ],
  "plan": [
    {
      "week": "W1",
      "focus": "命令 / 权限 / vim / gcc",
      "output": "能在 Linux 上独立写并编译 C"
    },
    {
      "week": "W2",
      "focus": "Makefile / 文件 IO",
      "output": "多文件工程 + 文件读写工具"
    },
    {
      "week": "W3",
      "focus": "进程 / 信号",
      "output": "fork/exec + 信号处理 demo"
    },
    {
      "week": "W4",
      "focus": "IPC：管道 / 消息队列",
      "output": "两个进程通信 demo"
    },
    {
      "week": "W5",
      "focus": "共享内存 / 信号量 / Socket",
      "output": "生产者消费者 + echo 服务"
    },
    {
      "week": "W6",
      "focus": "线程 / TCP 实战",
      "output": "多线程服务器"
    },
    {
      "week": "W7",
      "focus": "IO 复用 / 线程池",
      "output": "epoll 服务器"
    },
    {
      "week": "W8",
      "focus": "24–26 端侧 / 串口 + 复习",
      "output": "端侧采集 demo + 八股清单"
    }
  ]
};
