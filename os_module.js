const os=require("os");
console.log("platform:",os.platform());
console.log("user:",os.userInfo());

console.log("architect:",os.arch());
console.log("free memory:",os.freedom(),"byte");
console.log("total memory:",os.totalmem(),"byte");
console.log("uptime:",os.uptime(),"seconds");
console.log("home directory:",os.homedir());
console.log("temporary directory:",os.tmdir());
console.log("operating system:",os.type());
console.log(process.argv);


