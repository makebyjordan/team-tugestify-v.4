module.exports = {
  apps: [{
    name: 'evolvance',
    script: 'npm',
    args: 'start',
    cwd: '/root/evolvance-public',
    env: {
      NODE_ENV: 'production',
      PORT: 3001
    },
    instances: 1,
    exec_mode: 'fork',
    autorestart: true,
    watch: false,
    max_memory_restart: '1G'
  }]
};
