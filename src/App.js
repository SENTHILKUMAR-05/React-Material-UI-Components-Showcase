
import './App.css';

import PrimarySearchAppBar from './Appbar';
import CustomizedAccordions from './components/Accordion';
import BasicAlerts from './components/Alert';


import ComboBox from './components/Autocomplete';
import IconAvatars from './components/Avatar';
import IconLabelButtons from './components/Button';
import MultiActionAreaCard from './components/Card';
import CheckboxLabels from './components/Checkbox';
import CountrySelect from './components/Country';
import BasicGrid from './components/Grids';
import CustomizedHook from './components/Multiple';

import BasicRating from './components/Ratings';

import InputFileUpload from './components/Upload';


function App() {
  return (
    <div className="App">
       <PrimarySearchAppBar/>
    
     <ComboBox />
    
     <CountrySelect />
     <CustomizedHook />
     <IconLabelButtons />
     <InputFileUpload />
     <CheckboxLabels />
     
     <BasicRating/>
     <IconAvatars />

     

     <CustomizedAccordions />
     <BasicAlerts/>

     
     <BasicGrid/>
     
     <MultiActionAreaCard/>
    </div>
  );  
}

export default App;
