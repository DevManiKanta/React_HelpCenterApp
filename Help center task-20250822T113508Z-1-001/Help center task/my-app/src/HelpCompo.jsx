import React,{useState} from 'react';
import './App.css';

const HelpCompo = () => {
  return (
    <div className="parent">
        <div className="div1">
            <div className="div1-1" >
            <img src="https://assets-global.website-files.com/5ff3926f03b3ba26b7d639cb/60c388bf3c3ae4d1d10653e7_Abstract_Wordmark-White.svg" alt="abstract"/>
              <h1>|Help Center</h1>
            </div>
            <div className="div1-2">
               <button className="button1"> Submit request</button>
               <button className="button2">Sign In</button>
            </div>
               <div className="div1-3">
               <img  className="search"src="search.png"/>
               <img  className="Hambg"src="https://cdn-icons-png.flaticon.com/128/9121/9121524.png"/>
            </div>
        </div>
        <div className="div2">
           <h1 className="help-f"> How can we help?</h1>
           <input type="text" placeholder='Search'/>
        </div>
        <div className="parent2">
      <div className="div4">
            <div>
                <img className="img1"src="https://theme.zdassets.com/theme_assets/2197739/aed6500f4da41c641f3de5d96247eb6654e9c386.png"/>
                </div>   
            <div id="id"><h1>Using Abstract</h1>
            <h3>Abstract lets you manage, version, and document your designs in one place.</h3>
            <h3 className='LearnMore'>Learn More →</h3>
            </div>
            <div>
                <img className="img1"src="https://theme.zdassets.com/theme_assets/2197739/91588b3d042df901d9b941ccbb57af4f151401c7.png"/>
                    </div>
            <div id="id" ><h1>Manage your account</h1>
            <h3>Configure your account settings, such as your email, profile details, and password.</h3>
            <h3 className='LearnMore'>Learn More →</h3>
            </div>         
         </div>
         <div className="div4">
            <div>
                <img src="https://theme.zdassets.com/theme_assets/2197739/50d0db451c0e1e66e1caddd142986fcf6792ca05.png"/>
                    </div>
            <div id="id">
              <h1>Manage organizations, teams, and projects
              </h1>
            <h3 > Use Abstract organizations, teams, and projects to organize your people and your work.</h3>
            <h3 className='LearnMore'>Learn More →</h3>
            </div>
            <div>
                <img className="img1"src="https://theme.zdassets.com/theme_assets/2197739/3e82d0126e97d7b7c60a611d4e11b3c278d33743.png"/>
                    </div>
            <div id="id"><h1>
            Manage billing</h1>
            <h3>Change subscriptions and payment details.</h3>
            <h3 className='LearnMore'>Learn More →</h3>
            </div>        
         </div>
         <div className="div4">
            <div>
                <img className="img1"src="https://theme.zdassets.com/theme_assets/2197739/7712592465ef5c7bf18f1c7cb16e19ab44eb81e3.png"/>
                    </div>
            <div id="id"><h1>Authenticate to Abstract</h1>
            <h3>Set up and configure SSO, SCIM, and Just-in-Time provisioning.</h3>
            <h3 className='LearnMore'>Learn More →</h3>
            </div>
            <div className='div4-1'>
              <div>
                <img className="img1"src="https://theme.zdassets.com/theme_assets/2197739/dcc25d18e224d12621d74e545cc8bdd1b5685ca8.png"/>
                </div>
                    </div>
            <div id="id">
              <h1>
            Abstract support</h1>
            <h3>Get in touch with a human.</h3>
            <h3 className='LearnMore'>Learn More →</h3>
            </div>        
         </div>
       </div> 
       <div className="footer">
        
           <div>
            <h1>Abstract</h1>
            <p>Start Trial</p>
            <p>Pricing</p>
          <p>Download</p>
           </div>
           
           <div>
            <h1>Resources</h1>
            <p>Blog</p>
            <p>Help center</p>
            <p>Release notes</p>
          <p>status</p>
           </div>
           <div>
           <h1>Community</h1>
                  <p>Twitter</p>
                   <p>LinkedIn</p>
              <p>Facebook</p>
             <p>Dribbble</p> 
            <p>Podcast</p>

           </div>
           <div>    
       <h1>Company</h1>
        <p>About Us</p>
       <p>Careers</p>
          <p>Legal</p>
           </div>
     <div className="footer-End">
 <h3>© Copyright 2023</h3>
<h3>bstract Studio Design, Inc.</h3>
<h3>All rights reserved</h3>
     </div>
        </div>    
    </div>
  )
}

export default HelpCompo