import React, { useContext } from 'react';
import {BookContext} from './bookContext';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import ReadList from './list/Readlist';
import WhishList from './list/WhishList';
const Listed = () => {

    const {storeBooks,storeWish}=useContext(BookContext)
    console.log(storeBooks,storeWish)
    return (
        <div>
            <p className='my-7 text-4xl text-center font-bold bg-base-300 py-14 rounded-2xl'>Books</p>
            <p className='mb-7 text-center btn font-bold'>sort by</p>
  <Tabs>
    <TabList>
      <Tab>Read List</Tab>
      <Tab>Whish List</Tab>
    </TabList>

    <TabPanel>
           <ReadList></ReadList>
    </TabPanel>
    <TabPanel>
          <WhishList></WhishList>
    </TabPanel>
  </Tabs>
        </div>
    );
};

export default Listed;