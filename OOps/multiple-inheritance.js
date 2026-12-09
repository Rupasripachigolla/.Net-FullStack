"use strict";
class StartApplication {
    paymentProcess() {
        console.log("1st cls with payment process");
    }
    postStatus() {
        console.log("2nd cls with post status method");
    }
    calling() {
        console.log("3rd cls with calling method");
    }
    receiving() {
        console.log("3rd cls with receiving method");
    }
    liveLocationShare(x, y) {
        return [x, y];
    }
    currentLocationShare(x, y) {
        return [x, y];
    }
    run() {
        this.paymentProcess();
        this.postStatus();
        this.calling();
        this.receiving();
        let currentLocation = this.currentLocationShare(522.12, 5467.32);
        let liveLocation = this.liveLocationShare(4456.45, 66);
        console.log(currentLocation);
        console.log(liveLocation);
    }
}
let t1 = new StartApplication();
t1.run();
