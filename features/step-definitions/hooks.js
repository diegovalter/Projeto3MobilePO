const { Before, After } = require('@wdio/cucumber-framework');

Before(async () => {
    // Esse código roda ANTES de cada cenário
    // Ideal para garantir que o app resetou ou abriu na tela inicial
    await driver.reloadSession(); // Ou reloadSession() se precisar de um reset total
});

After(async () => {
    // Esse código roda DEPOIS de cada cenário
    // Ideal para tirar um print em caso de falha para o seu relatório
    await driver.terminateApp('com.swaglabsmobileapp'); 
});