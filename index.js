const { SMTPServer } = require("smtp-server");
const server = new SMTPServer({
    authOptional: true,
    allowInsecureAuth: true,
    onConnect(session, cb) {
        if (session.remoteAddress === "127.0.0.1") {
            return cb(new Error("Connections from localhost are not allowed"));
        }
        cb(); // accept
    },

    onMailFrom(address, session, cb) {
        if (!address.address.endsWith("@gmail.com")) {
            return cb(Object.assign(new Error("Only Gmail addresses are allowed"), { responseCode: 550 }));
        }
        cb(); // accept
    },
    onRcptTo(address, session, cb) {
        if (address.address === "blackhole@example.com") {
            return cb(new Error("User unknown"));
        }
        cb();
    },
    onData(stream, session, cb) {
        stream.on("data", (chunk) => {
            console.log(`Received data: ${chunk.toString()}`);
        });
        stream.on("end", () => {
            console.log("End of data");
            cb();
        });
    }


});
server.listen(25, () => console.log("SMTP Server is running...on port 25"));