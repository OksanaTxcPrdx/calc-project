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

let isCalculated = false;

const appData = {
    title: '',
    screens: [],
    countScreens: 0,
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

    // isString: function (str) {
    //     return str.trim() !== '' && !appData.isNumber(str);
    // },

    init: function () {
        this.addTitle();
        this.getRollback();
        startBtn.addEventListener('click', appData.start);
        plusBtn.addEventListener('click', appData.addScreenBlock);
        resetBtn.addEventListener('click', appData.reset);
    },

    addTitle: function () {
        document.title = pageTitle.textContent;
    },
    start: function () {
        if (appData.checkScreens()) {
            appData.addScreens();
            appData.addServices();
            appData.addPrices();
            appData.showResult();
            isCalculated = true;

            const inputs = document.querySelectorAll('input[type=text]');
            const selects = document.querySelectorAll('select[name=views-select]');
            plusBtn.disabled = true;
            inputs.forEach(input => {
                input.disabled = true;
            })
            selects.forEach(select => {
                select.disabled = true;
            })

            startBtn.style.display = 'none';
            resetBtn.style.display = '';
        } else {
            alert('Заполните все поля!');
        }
    },

    reset: function () {
        screens = document.querySelectorAll('.screen');

        for (let i = 1; i < screens.length; i++) {
            screens[i].remove();
        }
        //console.log(screens);

        const select = screens[0].querySelector('select');
        const input = screens[0].querySelector('input');
        select.disabled = false;
        select.options[0].selected = true;

        input.disabled = false;
        input.value = '';

        plusBtn.disabled = false;

        otherItemsPercent.forEach(item => {
            const chkPersent = item.querySelector('input[type=checkbox]');
            chkPersent.checked = false;
        })
        otherItemsNumber.forEach(item => {
            const chkNumber = item.querySelector('input[type=checkbox]');
            chkNumber.checked = false;
        })
        rangeRollbackInput.value = 0;
        rangeValueRollbackSpan.textContent = '0%'


        totalInputs.forEach(input => input.value = '0');

        appData.title = '';
        appData.screens = [];
        appData.countScreens = 0;
        appData.screenPrice = 0;
        appData.rollback = 0;
        appData.adaptive = true;
        appData.servicesPercent = {};
        appData.servicesNumber = {};
        appData.servicePricesPersent = 0;
        appData.servicePricesNumber = 0;
        appData.fullPrice = 0;
        appData.servicePercentPrice = 0;
        console.log(appData)
        startBtn.style.display = '';
        resetBtn.style.display = 'none';
        isCalculated = false;

    },

    showResult: function () {
        total.value = this.screenPrice;
        totalCountOther.value = this.servicePricesPersent + this.servicePricesNumber;
        fullTotalCount.value = this.fullPrice;
        totalCountRollback.value = this.servicePercentPrice;
        totalCount.value = this.countScreens;

    },

    addScreens: function () {
        screens = document.querySelectorAll('.screen');
        screens.forEach((screen, index) => {
            const select = screen.querySelector('select');
            const input = screen.querySelector('input');
            const selectName = select.options[select.selectedIndex].textContent;

            appData.screens.push({
                id: index,
                name: selectName,
                count: +input.value,
                price: +select.value * +input.value,
            })
        })

        //console.log(appData.screens);
    },

    checkScreens: function () {
        screens = document.querySelectorAll('.screen');
        let isValid = true;
        screens.forEach((screen, index) => {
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
        otherItemsPercent.forEach(item => {
            const check = item.querySelector('input[type=checkbox]');
            const label = item.querySelector('label');
            const input = item.querySelector('input[type=text]');

            if (check.checked) {
                this.servicesPercent[label.textContent] = +input.value;
            }
        })

        otherItemsNumber.forEach(item => {
            const check = item.querySelector('input[type=checkbox]');
            const label = item.querySelector('label');
            const input = item.querySelector('input[type=text]');

            if (check.checked) {
                this.servicesNumber[label.textContent] = +input.value;
            }
        })

    },
    addScreenBlock: function () {
        screens = document.querySelectorAll('.screen');
        const cloneScreen = screens[0].cloneNode(true);

        screens[screens.length - 1].after(cloneScreen);
    },

    addRollbackValue: function () {
        appData.rollback = +rangeRollbackInput.value;
        if (isCalculated) {
            totalCountRollback.value = Math.ceil(appData.fullPrice - appData.fullPrice * (appData.rollback / 100));
        }
    },

    showRollbackSpan: function () {
        rangeValueRollbackSpan.textContent = `${rangeRollbackInput.value}%`
    },


    getRollback: function () {
        rangeRollbackInput.addEventListener('change', appData.addRollbackValue);
        rangeRollbackInput.addEventListener('input', appData.showRollbackSpan);

    },


    addPrices: function () {

        this.screenPrice += this.screens.reduce((sum, screen) => sum + Number(screen.price), 0);
        this.countScreens = this.screens.reduce((totalCounter, screensCount) => totalCounter + screensCount.count, 0);

        for (let key in this.servicesNumber) {
            this.servicePricesNumber += this.servicesNumber[key]
        }

        for (let key in this.servicesPercent) {
            this.servicePricesPersent += this.screenPrice * (this.servicesPercent[key] / 100)
        }

        this.fullPrice = this.screenPrice + this.servicePricesPersent + this.servicePricesNumber;

        this.servicePercentPrice = Math.ceil(this.fullPrice - this.fullPrice * (this.rollback / 100));
    },

    logger: function () {
        // for (let key in appData) {
        //     console.log(key);
        // }
        console.log(this.fullPrice);
        console.log(this.servicePercentPrice);
        console.log(this.screens);

    },

}

appData.init();