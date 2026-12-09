//mutiple inheritance
interface PaymentModel{
paymentProcess():void;
}
interface StatusModel{
    postStatus():void;
    }
interface  VoiceCallModel{
    calling():void;
    receiving():void;
}
interface LocationShareModel{
    liveLocationShare(x:number,y:number):number[];
    currentLocationShare(x:number,y:number):number[];

    }
class StartApplication implements PaymentModel,StatusModel,VoiceCallModel,LocationShareModel{
    paymentProcess(): void {
        console.log("1st cls with payment process")
    }
    postStatus(): void {
        console.log("2nd cls with post status method")
    }
    
    calling(): void {
        console.log("3rd cls with calling method")
    }
    receiving():void{
        console.log("3rd cls with receiving method")
    }
    liveLocationShare(x: number, y: number): number[]{
        return[x,y] 
    }

    currentLocationShare(x: number, y: number): number[]{
        return[x,y]
    }
    run():void{
        this.paymentProcess();
        this.postStatus();
        this.calling();
        this.receiving();
        let currentLocation=this.currentLocationShare(522.12,5467.32);
        let liveLocation=this.liveLocationShare(4456.45,66);
        console.log(currentLocation)
        console.log(liveLocation) 
    }
}
let t1=new StartApplication()
t1.run()