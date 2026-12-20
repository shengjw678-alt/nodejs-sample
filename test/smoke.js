// 冒烟测试：启动 app.js（监听 3000 端口）后请求 /fib?n=10，期望返回 55
var http = require('http');

var expected = '55';
var url = 'http://127.0.0.1:3000/fib?n=10';

require('../app.js');

http.get(url, function (res) {
    var body = '';
    res.on('data', function (chunk) {
        body += chunk;
    });
    res.on('end', function () {
        if (res.statusCode === 200 && body === expected) {
            console.log('test passed: GET /fib?n=10 => ' + body);
            process.exit(0);
        } else {
            console.error('test failed: status=' + res.statusCode + ' body=' + body);
            process.exit(1);
        }
    });
}).on('error', function (e) {
    console.error('test failed: ' + e.message);
    process.exit(1);
});
