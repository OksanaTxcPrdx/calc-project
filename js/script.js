'use strict'

const pageTitle = document.getElementsByTagName('h1')[0];
const plusBtn = document.querySelector('.screen-btn');
const otherItemsPercent = document.querySelectorAll('.other-items.percent');
const otherItemsNumber = document.querySelectorAll('.other-items.number');

const rangeRollbackInput = document.querySelector('.rollback input[type=range]');
const rangeValueRollbackSpan = document.querySelector('.rollback span.range-value');

const totalInputs = Array.from(document.getElementsByClassName('total-input'));
const total = totalInputs[0];
const totalCount = totalInputs[1];
const totalCountOther = totalInputs[2];
const fullTotalCount = totalInputs[3];
const totalCountRollback = totalInputs[4];
let screens = document.querySelectorAll('.screen');

const handlerBtns = document.getElementsByClassName('handler_btn');
const startBtn = handlerBtns[0];
const resetBtn = handlerBtns[1];

const appData = {
    title: '',
    screens: [],
    screenPrice: 0,
    rollback: 0,
    adaptive: true,
    servicesPercent: {},
    servicesNumber: {},
    servicePricesPersent: 0,
    servicePricesNumber: 0,
    fullPrice: 0,
    servicePercentPrice: 0,

    isNumber: function (num) {
        return !isNaN(parseFloat(num)) && isFinite(num);
    },

    isString: function (str) {
        return str.trim() !== '' && !appData.isNumber(str);
    },

    init: function () {
        appData.addTitle();
        appData.getRollback();
        startBtn.addEventListener('click', appData.start);
        plusBtn.addEventListener('click', appData.addScreenBlock);
    },

    addTitle: function () {
        document.title = pageTitle.textContent;
    },

    start: function () {
        console.log(appData.checkScreens());
        if (appData.checkScreens()) {
            appData.addScreens();
            appData.addServices();
            appData.addPrices();

            appData.showResult();
        } else {
            alert('Заполните все поля!');
        }

        // appData.getFullPrice(appData.screenPrice, appData.allServicePrices);
        // appData.getServicePercentPrices(appData.fullPrice, appData.rollback);

        // appData.logger();
        // console.log(appData);

    },
    showResult: function () {
        total.value = appData.screenPrice;
        totalCountOther.value = appData.servicePricesPersent + appData.servicePricesNumber;
        fullTotalCount.value = appData.fullPrice;
        totalCountRollback.value = appData.servicePercentPrice;

    },
    addScreens: function () {
        screens = document.querySelectorAll('.screen');
        screens.forEach(function (screen, index) {
            const select = screen.querySelector('select');
            const input = screen.querySelector('input');
            const selectName = select.options[select.selectedIndex].textContent;

            appData.screens.push({
                id: index,
                name: selectName,
                price: +select.value * +input.value
            })
        })

        console.log(appData.screens);
    },

    checkScreens: function () {
        screens = document.querySelectorAll('.screen');
        let isValid = true;
        screens.forEach(function (screen, index) {
            const select = screen.querySelector('select');
            const input = screen.querySelector('input');

            if (select.options[0].selected === true) {
                isValid = false;
            }
            if (!appData.isNumber(input.value)) {
                isValid = false;
            }

        })
        return isValid;
    },

    addServices: function () {
        otherItemsPercent.forEach(function (item) {
            const check = item.querySelector('input[type=checkbox]');
            const label = item.querySelector('label');
            const input = item.querySelector('input[type=text]');

            if (check.checked) {
                appData.servicesPercent[label.textContent] = +input.value;
            }
        })

        otherItemsNumber.forEach(function (item) {
            const check = item.querySelector('input[type=checkbox]');
            const label = item.querySelector('label');
            const input = item.querySelector('input[type=text]');

            if (check.checked) {
                appData.servicesNumber[label.textContent] = +input.value;
            }
        })

    },
    addScreenBlock: function () {
        const cloneScreen = screens[0].cloneNode(true);

        screens[screens.length - 1].after(cloneScreen);
    },

    addRollbackValue: function () {
        appData.rollback = +rangeRollbackInput.value;
    },

    showRollbackSpan: function () {
        rangeValueRollbackSpan.textContent = `${rangeRollbackInput.value}%`

    },

    getRollback: function () {
        rangeRollbackInput.addEventListener('change', appData.addRollbackValue);
        rangeRollbackInput.addEventListener('input', appData.showRollbackSpan);

    },

    addPrices: function () {

        appData.screenPrice += appData.screens.reduce((sum, screen) => sum + Number(screen.price), 0);

        for (let key in appData.servicesNumber) {
            appData.servicePricesNumber += appData.servicesNumber[key]
        }

        for (let key in appData.servicesPercent) {
            appData.servicePricesPersent += appData.screenPrice * (appData.servicesPercent[key] / 100)
        }

        appData.fullPrice = appData.screenPrice + appData.servicePricesPersent + appData.servicePricesNumber;

        appData.servicePercentPrice = Math.ceil(appData.fullPrice - appData.fullPrice * (appData.rollback / 100));
    },
    // return total price considering the rollback
    // getServicePercentPrices: function (totalPrice, rollbackPercent) {
    //     // appData.getServicePercentPrices(appData.fullPrice, appData.rollback);
    //     appData.servicePercentPrice = Math.ceil(totalPrice - totalPrice * (rollbackPercent / 100));
    // },
    // return massege with discount for customer
    getRollbackMessage: function (price) {
        switch (true) {
            case price >= 30_000:
                return "Даем скидку в 10%";
                break;
            case price >= 15_000 && fullPrice < 30_000:
                return "Даем скидку в 5%";
                break;
            case price >= 0 && fullPrice < 15_000:
                return "Скидка не предусмотрена";
                break;
            default:
                return "Что то пошло не так";
                break;
        }
    },

    logger: function () {
        // for (let key in appData) {
        //     console.log(key);
        // }

        console.log(appData.fullPrice);
        console.log(appData.servicePercentPrice);
        console.log(appData.screens);

    },

}

appData.init();