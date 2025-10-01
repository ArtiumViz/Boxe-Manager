module.exports = {
    apps: [
        {
            name: "artiumviz-boxe",
            script: "npm",
            args: "start",
            cwd: "/var/www/artiumviz-boxe",
            env: {
                NODE_ENV: "production",
                PORT: "3000"
            },
            instances: "max",
            exec_mode: "cluster",
            max_memory_restart: "1G",
            node_args: "--max-old-space-size=1024",
            error_file: "/var/log/pm2/artiumviz-boxe-error.log",
            out_file: "/var/log/pm2/artiumviz-boxe-out.log",
            log_file: "/var/log/pm2/artiumviz-boxe.log",
            time: true,
            watch: false,
            ignore_watch: ["node_modules", ".next", "logs"]
        }
    ]
}