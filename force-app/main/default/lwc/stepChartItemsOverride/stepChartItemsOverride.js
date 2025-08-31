import OmniscriptStepChartItems from 'omnistudio/omniscriptStepChartItems';
import tmpl from './stepChartItemsOverride.html'
import IMAGE_URL from '@salesforce/resourceUrl/StopSign';

export default class StepChartItemsOverride extends OmniscriptStepChartItems 
{
    isAllowed =false;
    stopSign = IMAGE_URL //https://postimg.cc/fVT07R0w

    constructor() { 
        super();
    }

    render(){
        return tmpl;
    }

    connetedCallback(){
        this.isVertical = true;
    }
    
    handleStepClick(event){
        if(this.currentIndex != this.lastStepIndex){
            super.handleStepClick(event);
        }
        else{
           this.template.querySelector("omnistudio-modal").openModal();
        }
       
    }
}