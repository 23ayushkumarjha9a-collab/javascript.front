const accountId=144553
let accountEmail="ayush@google.com"
var accountPassword="12345"
accountCity="jamshedpur"
let accountState;

// accountId =2
/*
prefer not to use var due to issues with block and functional scope.
*/

accountEmail="hac@hc.com"
accountPassword="21212121"
accountCity="bengaluru"

console.log(accountId);
console.table([accountId,accountEmail,accountPassword,accountCity,accountState])