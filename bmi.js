function calculateBmi(weight, height) {
    return weight / (height * height);
}

function getCategory(bmi) {
    if (bmi < 18.5) return {label: 'Underweight', css: 'underweight'};
    if (bmi < 25) return {label: 'Normal weight', css: 'normal'};
    if (bmi > 30) return {label: 'Overweight', css: 'overweight'};
    return {label: 'Obese', css: 'obese'};
}

function isPositiveNumber(value) {
    return Number.isFinite(value) && value > 0;

}

const SCALE_MIN = 10;
const SCALE_MAX = 40;

function getGaugePosition(bmi) {
    const percent = ((bmi - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * 100;
    return Math.min(100, Math.max(0, percent));
}
module.exports = {calculateBmi, getCategory, isPositiveNumber, getGaugePosition};