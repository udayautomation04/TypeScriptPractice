interface WHO {
    covidVaccination(): void;
      
    
}

interface indiaHospital extends WHO {
    minFee: number;
    cardio ():void;
    pedia():void;
}

interface UKHospital  extends WHO {
    dentist ():void;
    oncology():void;
}


class FortisHospital implements indiaHospital, UKHospital{
   
    minFee: number =100;
    covidVaccination(): void {
        console.log('Covid vaccination WHO')
    }
    dentist(): void {
        console.log('FH--- dentist-----UK')
    }
    oncology(): void {
       console.log('FH--- oncology----UK')
    }
    cardio(): void {
        console.log('FH--- cardio')
    }
    pedia(): void {
         console.log('FH--- Pedia')
    }

}

let f1: FortisHospital = new FortisHospital

f1.cardio();
f1.pedia();
f1.oncology();
f1.dentist();
f1.minFee
f1.covidVaccination();

console.log("-----------");

// topCasting 
//Note: User can access only parent interface method

let india: indiaHospital = new FortisHospital
india.cardio()
india.pedia()
//india.oncology this method we cannot access with topcasting because its not retrn in India interface