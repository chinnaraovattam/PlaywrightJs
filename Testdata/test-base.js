const base = require('@playwright/test');

exports.customtest = base.test.extend({
testDataForOrder :{
    username : "chinnarao.vattam@gmail.com",
    password : "Lohit@5412",
   productName : "ZARA COAT 3",
   card : "4542993192924242",
   cvv : "234",
   nameOnCard : "Chinnarao vattam",
   coupon : "rahulshettyacademy"
},
});