import OmniscriptStepChart from 'omnistudio/omniscriptStepChart';
import tmpl from './stepChartOverride.html';

export default class StepChartOverride extends OmniscriptStepChart 
{
    constructor() { 
        super();
    }

    connectedCallback()
    {
        this.isVertical = true;
    }
    render(){
        return tmpl;
    }
    
}