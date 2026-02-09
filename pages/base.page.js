module.exports = class BasePage {
    async scrolldatela(scroll) {
        for (let i = 0; i < scroll; i++) {
            await driver.action('pointer')
                .move(  { duration: 0, x: 500, y: 1700 }) // Ponto inicial (embaixo)
                .down(  { button: 0 })
                .move(  { duration: 1000, x: 500, y: 500 }) // Arrastou para cima
                .up(    { button: 0 })
                .perform()

            await driver.pause(500)
        }
    }
} 