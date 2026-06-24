// Abstract class: 
// can not create the object of the Abstract class
// can have abstract mehtod: a method does not have method body : no method body
// Can have non abstract methods: have method body
// abs + non abs methods ---> 0 to 100% abstraction : partial abstraction


// class can extends only one Abstract class
// Constructor cannot be create and cannot be called because construct called by object and in abstract class object cann not be create
// when user create child class object and parent class constructor be called.

abstract class Page {

    constructor() {
        console.log('default parent const....')
    }


    abstract title(): void; // abstract keyword is requried for abstract method
    abstract url(): void;

    pageLoading(): void {
        console.log('page is loaded in 20 secs');
    }

    footers(): void {
        console.log('display Footer links');
    }

}

class LoginPage extends Page {

    constructor() {
        super(); // without super keyword we cannot create constructor in child class
        console.log('Login page constructor...')
    }

    override title(): void {
        console.log("Page Title")
    }
    override  url(): void {
        console.log("Login page url ")
    }

    pageLoading(): void {
        console.log("Login page is loaded in 5 sec");
    }

    doLogin(username: string, password: string): void {
        console.log(username, password, 'logged into the app');
    }

}

let lp: LoginPage = new LoginPage();
lp.title();
lp.url();
lp.pageLoading();
lp.doLogin('Uday', 'pass@123');