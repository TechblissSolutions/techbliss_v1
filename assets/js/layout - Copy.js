function makeElement(
  myElem = "div",
  myClass,
  attribute = "",
  value = "",
  content = ""
) {
  let i = 0;
  let elem = document.createElement(myElem);
  if (content) {
    elem.innerHTML = content;
  }
  elem.className = myClass;
  if (attribute) {
    attribute.forEach((element) => {
      elem.setAttribute(element, value[i]);
      i++;
    });
  }
  return elem;
}

document.addEventListener("DOMContentLoaded", function () {
  let header = document.querySelector(".header");
  let content1 = `

    <!--==============================
    Mobile Menu
  ============================== -->
   <!-- Menu Toggle Button -->

<!-- Sidebar Menu -->


<div class="th-menu-wrapper">
        <div class="th-menu-area text-center">
            <button class="th-menu-toggle"><i class="fal fa-times"></i></button>
            <div class="mobile-logo">
                <a class="icon-masking" href="index.html"><span data-mask-src="assets/img/logo.svg" class="mask-icon"></span><img src="assets/img/logo.svg" alt="Webteck"></a>
            </div>

            <div class="th-mobile-menu">
                <ul>
                    <li>
                        <li class="menu-item-has-children">
                        <a href="#">Company</a>
                        <ul class="sub-menu">
                            <li><a href="about.html">About us</a></li>
                            <li><a href="partner.html">Partners</a></li>
                            <li><a href="career.html">Careers</a></li>
                            <li><a href="blog-details.html">Contact Us</a></li>
                        </ul>
                    </li>
            
                    </li>
                    <li class="menu-item-has-children menu-item-has-children mega-menu-wrap"><a href="#">Product</a>
                       <ul class="mega-menu">
                            <li><a href="#">Communication</a>
                                <ul>
                                    <li><a href="index.html">Digital Agency</a></li>
                                    <li><a href="google-workspace.html">Google Workspace</a></li>
                                    <li><a href="home-software-company.html">Microsoft 365</a></li>
                                    <li><a href="home-software-company-2.html">Zoho Mail</a></li>
                                    <li><a href="home-startup-company.html">Hybrid</a></li>
                                   

                                </ul>
                            </li>
                            <li><a href="#">Security</a>
                                <ul>
                                    <li><a href="home-sass-landing-2.html">Cyber Security (end-point)</a></li>
                                    <li><a href="home-app-landing.html">Data Security</a></li>
                                    <li><a href="home-ai-technology.html">Network Security</a></li>
                                    <li><a href="home-cyber-security.html">Backup & Archiving</a></li>
                                    

                                </ul>
                            </li>
                            <li><a href="#">Cloud</a>
                                <ul>
                                    <li><a href="home-digital-agency-op.html">Google Cloud Platform GCP</a></li>
                                    <li><a href="home-web-development-op.html">Microsoft Azure</a></li>
                                    <li><a href="home-software-company-op.html">Amazon Web Services AWS</a></li>
                                    <li><a href="home-software-company-2-op.html">Hybrid Cloud</a></li>
                                    

                                </ul>
                            </li>
                            <li><a href="#">Enterprise</a>
                                <ul>
                                    <li><a href="home-sass-landing-2-op.html">CRM (zoho, odoo, freshworks, leadsquare)</a></li>
                                    <li><a href="home-app-landing-op.html">ERP Solution</a></li>
                                    <li><a href="home-ai-technology-op.html">SaaS Solution</a></li>
                                    <li><a href="ai-solution.html">AI Solution</a></li>
                                    
                                </ul>
                            </li>
                        </ul>
                              

                    </li>
                    <li class="menu-item-has-children menu-item-has-children mega-menu-wrap">
                        <a href="#">Services</a>
                         <ul class="mega-menu">
                            <li><a href="#">Design & Develop</a>
                                <ul>
                                    <li><a href="index.html">Website</a></li>
                                    <li><a href="home-web-development.html">Web Development</a></li>
                                    <li><a href="home-software-company.html">Graphics</a></li>
                                    <li><a href="home-software-company-2.html">Mobile App</a></li>
                                    <li><a href="home-startup-company.html">E-Commerce</a></li>
                                   

                                </ul>
                            </li>
                            <li><a href="#">Digital Marketing</a>
                                <ul>
                                    <li><a href="home-sass-landing-2.html">SCO</a></li>
                                    <li><a href="home-app-landing.html">Social Media Marketing</a></li>
                                    <li><a href="home-ai-technology.html">Content (Strategy, Outreach)</a></li>
                                    <li><a href="home-cyber-security.html">Performance Marketing</a></li>
                                    

                                </ul>
                            </li>
                            <li><a href="#">Technical Support</a>
                                <ul>
                                    <li><a href="home-digital-agency-op.html">Setup & Implementation</a></li>
                                    <li><a href="home-web-development-op.html">Data Migration</a></li>
                                    <li><a href="home-software-company-op.html">Managed Support</a></li>
                                    <li><a href="home-software-company-2-op.html">Training</a></li>
                                    
                                </ul>
                            </li>
                            <li><a href="#">AI Automation</a>
                                <ul>
                                    <li><a href="home-sass-landing-2-op.html">ChatBot (AI & WhatsApp)</a></li>
                                    <li><a href="home-app-landing-op.html">AI Agents</a></li>
                                    <li><a href="home-ai-technology-op.html">AI Influencers</a></li>
                                    <li><a href="home-cyber-security-op.html">Customise</a></li>
                                    
                                </ul>
                            </li>
                        </ul>
                    </li>
                    <li class="menu-item-has-children">
                        <a href="#">More</a>
                        <ul class="sub-menu">
                            <li class="menu-item-has-children">
                                <a href="#">Shop</a>
                                <ul class="sub-menu">
                                    <li><a href="shop.html">Shop</a></li>
                                    <li><a href="shop-details.html">Shop Details</a></li>
                                    <li><a href="cart.html">Cart Page</a></li>
                                    <li><a href="checkout.html">Checkout</a></li>
                                    <li><a href="wishlist.html">Wishlist</a></li>
                                </ul>
                            </li>
                            <li><a href="team.html">Team</a></li>
                            <li><a href="team-details.html">Team Details</a></li>
                            <li><a href="project.html">Project</a></li>
                            <li><a href="project-details.html">Project Details</a></li>
                            <li><a href="gallery.html">Gallery</a></li>
                            <li><a href="pricing.html">Pricing</a></li>
                            <li><a href="faq.html">Faq Page</a></li>
                            <li><a href="error.html">Error Page</a></li>
                        </ul>
                    </li>
                  
                </ul>
            </div>
        </div>
    </div>

    <!--==============================
    Sidemenu
============================== -->
    <div class="sidemenu-wrapper d-none d-lg-block ">
        <div class="sidemenu-content bg-black2">
            <button class="closeButton sideMenuCls"><i class="far fa-times"></i></button>
            <div class="widget footer-widget">
                <h3 class="widget_title">About Company</h3>
                <div class="th-widget-about">
                    <p class="about-text">Professionally redefine transparent ROI through low-risk high-yield imperatives. Progressively create empowered. cost effective users via team driven.</p>
                    <div class="th-social">
                        <a href="https://www.facebook.com/"><i class="fab fa-facebook-f"></i></a>
                        <a href="https://www.twitter.com/"><i class="fab fa-twitter"></i></a>
                        <a href="https://www.linkedin.com/"><i class="fab fa-linkedin-in"></i></a>
                        <a href="https://www.whatsapp.com/"><i class="fab fa-whatsapp"></i></a>
                        <a href="https://www.youtube.com/"><i class="fab fa-youtube"></i></a>
                    </div>
                </div>
            </div>
            <div class="widget footer-widget">
                <h3 class="widget_title">Recent Posts</h3>
                <div class="recent-post-wrap">
                    <div class="recent-post">
                        <div class="media-img">
                            <a href="blog-details.html"><img src="assets/img/blog/recent-post-2-1.jpg" alt="Blog Image"></a>
                        </div>
                        <div class="media-body">
                            <h4 class="post-title"><a class="text-inherit" href="blog-details.html">Unsatiable entreaties may collecting Power.</a></h4>
                            <div class="recent-post-meta">
                                <a href="blog.html"><i class="fal fa-calendar-days"></i>21 June, 2024</a>
                            </div>
                        </div>
                    </div>
                    <div class="recent-post">
                        <div class="media-img">
                            <a href="blog-details.html"><img src="assets/img/blog/recent-post-2-2.jpg" alt="Blog Image"></a>
                        </div>
                        <div class="media-body">
                            <h4 class="post-title"><a class="text-inherit" href="blog-details.html">Regional Manager limited time management.</a></h4>
                            <div class="recent-post-meta">
                                <a href="blog.html"><i class="fal fa-calendar-days"></i>22 June, 2024</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="widget footer-widget">
                <h3 class="widget_title">Get in touch!</h3>
                <div class="newsletter-widget">
                    <p class="footer-text">Subsrcibe to our upcoming latest article and news resources. Sign up today for hints. tips and the latest product news.</p>
                    <form action="#" class="newsletter-form">
                        <div class="form-group">
                            <input class="form-control" type="email" placeholder="Enter email address" required="">
                        </div>
                        <button type="submit" class="icon-btn"><i class="fa-solid fa-paper-plane"></i></button>
                    </form>
                </div>
            </div>
        </div>
    </div> 



    <!--==============================
    Header Area
==============================-->
    <header class="th-header header-layout18 header-absolute">
        <div class="sticky-wrapper">
            <!-- Main Menu Area -->
            <div class="menu-area">
                <div class="container th-container4">
                    <div class="row align-items-center justify-content-between">
                        <div class="col-auto">
                            <div class="header-logo">
                                <a class="icon-masking" href="index.html"><span data-mask-src="assets/img/logo.jpg" class="mask-icon"></span><img src="assets/img/logo.jpg" alt="Webteck"></a>
                            </div>
                        </div>
                        <div class="col-auto">
                            <nav class="main-menu d-none d-lg-inline-block">
                                <ul>
                                    <li>
                                         <li>
                        <li class="menu-item-has-children">
                        <a href="#">Company</a>
                        <ul class="sub-menu">
                            <li><a href="about.html">About us</a></li>
                            <li><a href="career.html">Careers</a></li>
                                <li><a href="partner.html">Partners</a></li>
                            <li><a href="contact.html">Contact Us</a></li>
                        </ul>
                    </li>
                                    </li>
                                    <li class="menu-item-has-children menu-item-has-children mega-menu-wrap"><a href="#">Product</a>
                                        <ul class="mega-menu">
                            <li><a href="#">Communication</a>
                                <ul>
                                    <li><a href="google-workspace.html">Google Workspace</a></li>
                                    <li><a href="microsoft-365.html">Microsoft 365</a></li>
                                    <li><a href="zoho-mail.html">Zoho Mail</a></li>
                                    <li><a href="hybrid.html">Hybrid Mail</a></li>
                                    

                                </ul>
                            </li>
                            <li><a href="#">Security</a>
                                <ul>
                                    <li><a href="home-cyber-security.html">Cyber Security (end-point)</a></li>
                                    <li><a href="data-security.html">Data Security</a></li>
                                    <li><a href="network-security.html">Network Security</a></li>
                                    <li><a href="backup-archiving.html">Backup & Archiving</a></li>
                                  

                                </ul>
                            </li>
                            <li><a href="#">Cloud</a>
                                <ul>
                                    <li><a href="google-cloud-platform.html">Google Cloud Platform GCP</a></li>
                                    <li><a href="microsoft-azure.html">Microsoft Azure</a></li>
                                    <li><a href="aws.html">Amazon Web Services AWS</a></li>
                                    <li><a href="hybrid-cloud.html">Hybrid Cloud</a></li>
                                    
                                </ul>
                            </li>
                            <li><a href="#">Enterprise</a>
                                <ul>
                                    <li><a href="crm.html">CRM (zoho, odoo, freshworks, leadsquare)</a></li>
                                    <li><a href="erp-solution.html">ERP Solution</a></li>
                                    <li><a href="saas-solution.html">SaaS Solution</a></li>
                                    <li><a href="ai-solution.html">AI Solution</a></li>
                                    
                                </ul>
                            </li>
                        </ul>
                              


                                    </li>
                                    <li class="menu-item-has-children menu-item-has-children mega-menu-wrap">
                                        <a href="#">Services</a>
                                         <ul class="mega-menu">
                            <li><a href="#">Design & Develop</a>
                                <ul>
                                    <li><a href="website.html">website</a></li>



                                    <li><a href="graphics.html">Graphics</a></li>
                                    <li><a href="mobile-app.html">Mobile App</a></li>
                                    <li><a href="ecommerce-website.html">E-Commerce Website</a></li>
                                   

                                </ul>
                            </li>
                            <li><a href="#">Digital Marketing</a>
                                <ul>
                                    <li><a href="sco.html">SCO</a></li>
                                    <li><a href="social-media-marketing.html">Social Media Marketing</a></li>
                                    <li><a href="performance-marketing.html">Performance Marketing</a></li>
                                    <li><a href="ecommerce-marketing.html">E-commerce Marketing</a></li>
                                   

                                </ul>
                            </li>
                            <li><a href="#">Technical Support</a>
                                <ul>
                                    <li><a href="setup-implementation.html">Setup & Implementation</a></li>
                                    <li><a href="data-migration.html">Data Migration</a></li>
                                    <li><a href="managed-support.html">Managed Support</a></li>
                                    <li><a href="employee-Training.html">Employee training</a></li>
                                   

                                </ul>
                            </li>
                            <li><a href="#">AI Automation</a>
                                <ul>
                                    <li><a href="chatbot.html">ChatBot (AI & WhatsApp)</a></li>
                                    <li><a href="ai-agents.html">AI Agents</a></li>
                                    <li><a href="ai-influencers.html">AI Influencers</a></li>
                                    <li><a href="custom-development.html">Customise</a></li>
                                   
                                </ul>
                            </li>
                        </ul>
                                    
                                    </li>




                                           <li class="menu-item-has-children menu-item-has-children mega-menu-wrap">
                                        <a href="#">More</a>
                                         <ul class="mega-menu">
                            <li><a href="#">Business Growth</a>
                                <ul>
                                    <li><a href="lead-generation.html">Lead Generation</a></li>
                                    <li><a href="inbound-content.html">Inbound Content Marketing</a></li>
                                    <li><a href="cro.html">CRO</a></li>
                                    <li><a href="endtoend-support.html">End-to-End Support</a></li>
                                   

                                </ul>
                            </li>
                            <li><a href="#">Telecom</a>
                                <ul>
                                    <li><a href="cloud-telephony.html">Cloud Telephony(IVR)</a></li>
                                    <li><a href="internet-lease-line.html">Internet Lease Line(Guidelines)</a></li>
                                    <li><a href="sip-trunk.html">SIP Trunk</a></li>
                                    <li><a href="mpsl.html"> MPLS</a></li>
                                   

                                </ul>
                            </li>
                            <li><a href="#">Public Relations</a>
                                <ul>
                                    <li><a href="print-media-marketing.html">Print Media Marketing</a></li>
                                    <li><a href="celebrity-endorsements.html">Celebrity Endorsements</a></li>
                                    <li><a href="event-marketing.html">Event Marketing</a></li>
                                    <li><a href="exhibition-marketing.html">Exhibition Marketing</a></li>
                                   

                                </ul>
                            </li>
                            <li><a href="#">Video Production</a>
                                <ul>
                                    <li><a href="ugcsocial-media.html">UGC & Social Media Videos</a></li>
                                    <li><a href="commercial-corporate.html">Commercial & Corporate Videos</a></li>
                                    <li><a href="high-production.html">High-Production Cinematic Cont</a></li>
                                    <li><a href="ecommerce-product-videos.html">E-Commerce & Product Videos</a></li>
                                   
                                </ul>
                            </li>
                        </ul>
                                        <!-- <ul class="sub-menu">
                                            <li><a href="service.html">Services</a></li>
                                            <li><a href="service-details.html">Services Details</a></li>
                                        </ul> -->
                                    </li>





                                            <li class="menu-item-has-children">
                        <a href="#">Resources</a>
                        <ul class="sub-menu">
                            
                            <li><a href="blog-details.html">Blog</a></li>
                           
                        </ul>
                    </li>

                                </ul>
                            </nav>
                            <button type="button" class="th-menu-toggle d-block d-lg-none"><i class="far fa-bars"></i></button>
                        </div>
                        <div class="col-auto d-none d-xl-inline-block">
                           
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </header><!--==============================
============================== -->	`;

  myHeader = makeElement("div", "", "", "", content1);
  header.append(myHeader);

  /*footer */
  let footer = document.querySelector(".footer");

  if (footer) {
    let content2 = `
      <footer class="footer-wrapper footer-layout1">
        <div class="footer-top">
            <div class="logo-bg"></div>
            <div class="container">
                <div class="row align-items-center">
                    <div class="col-xl-3">
                        <div class="footer-logo">
                            <a class="icon-masking" href="index.html"><h3 class="widget_title" style="color:#ffff;">
                                             Techbliss Solutions</h3></a>
                        </div>
                    </div>
                    <div class="col-xl-9">
                        <div class="footer-contact-wrap">
                            <div class="footer-contact">
                                <div class="footer-contact_icon">
                                    <i class="fas fa-phone"></i>
                                </div>
                                <div class="media-body">
                                    <span class="footer-contact_text">Quick Call Us:</span>
                                    <a href="tel:9716813099" class="footer-contact_link">971 681 3099</a>
                                </div>
                            </div>
                            <div class="footer-contact">
                                <div class="footer-contact_icon">
                                    <i class="fas fa-envelope"></i>
                                </div>
                                <div class="media-body">
                                    <span class="footer-contact_text">Mail Us On:</span>
                                    <a href="mailto:info@webteck.com" class="footer-contact_link">ansh@techbliss.in</a>
                                </div>
                            </div>
                            <div class="footer-contact">
                                <div class="footer-contact_icon">
                                    <i class="fas fa-location-dot"></i>
                                </div>
                                <div class="media-body">
                                    <span class="footer-contact_text">Visit Location:</span>
                                    <a href="https://www.google.com/maps" class="footer-contact_link">Delhi NCR</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="widget-area">
            <div class="container">
                <div class="row justify-content-between">
                    <div class="col-md-6 col-xxl-3 col-xl-4">
                        <div class="widget footer-widget">
                            <h3 class="widget_title">About Company</h3>
                            <div class="th-widget-about">
                                <p class="about-text"> Techbliss Solution, we revolutionize business operations with cutting-edge digital solutions tailored to your needs. Our expertise covers three key areas.</p><br>

                              <!--   <div class="th-social">
                                    <a href="https://www.facebook.com/"><i class="fab fa-facebook-f"></i></a>
                                    <a href="https://www.twitter.com/"><i class="fab fa-twitter"></i></a>
                                    <a href="https://www.linkedin.com/"><i class="fab fa-linkedin-in"></i></a>
                                    <a href="https://www.whatsapp.com/"><i class="fab fa-whatsapp"></i></a>
                                    <a href="https://www.youtube.com/"><i class="fab fa-youtube"></i></a>


                                </div> -->
                                <div class="widget footer-widget">
                            <h5 class="widget_title">How can we help ?</h5>
                                             <h1 class="widget_title"> <a href="tel:9716813099" class="footer-contact_link">971 681 3099</a></h1>
                                             <div class="th-social">
                                    <a href="https://www.facebook.com/"><i class="fab fa-facebook-f"></i></a>
                                    <a href="https://www.twitter.com/"><i class="fab fa-twitter"></i></a>
                                    <a href="https://www.linkedin.com/"><i class="fab fa-linkedin-in"></i></a>
                                    <a href="https://www.whatsapp.com/"><i class="fab fa-whatsapp"></i></a>
                                    <a href="https://www.youtube.com/"><i class="fab fa-youtube"></i></a>


                                </div>
                                </div>

                            </div>

                        </div>
                    </div>

                    <div class="col-md-6 col-xl-auto">
                        <div class="widget widget_nav_menu footer-widget">
                            <h3 class="widget_title">Product</h3>
                            <div class="menu-all-pages-container">
                                <ul class="menu">
                                    <li><a href="google-workspace.html">Google Workspace</a></li>
                                    <li><a href="microsoft-365.html">Microsoft 365</a></li>
                                    <li><a href="zoho-mail.html">Zoho Mail</a></li>
                                    <li><a href="hybrid.html">Hybrid Mail</a></li>
                                    <li><a href="home-cyber-security.html">Cyber Security</a></li>
                                    <li><a href="data-security.html">Data Security</a></li>
                                    <li><a href="network-security.html">Network Security</a></li>
                                    <li><a href="backup-archiving.html">Backup & Archiving</a></li>
                                    <li><a href="google-cloud-platform.html">GCP</a></li>
                                    <li><a href="microsoft-azure.html">Microsoft Azure</a></li>
                                    <li><a href="aws.html">Amazon Web Services</a></li>
                                    <li><a href="hybrid-cloud.html">Hybrid Cloud</a></li>
                                    <li><a href="crm.html">CRM</a></li>
                                    <li><a href="erp-solution.html">ERP Solution</a></li>
                                    <li><a href="saas-solution.html">SaaS Solution</a></li>
                                    <li><a href="ai-solution.html">AI Solution</a></li>
                                   

                                </ul>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-6 col-xl-auto">
                        <div class="widget widget_nav_menu footer-widget">
                            <h3 class="widget_title">SERVICES</h3>
                            <div class="menu-all-pages-container">
                                <ul class="menu">
                                    <li><a href="website.html">Website</a></li>
                                    <li><a href="graphics.html">Graphics</a></li>
                                    
                                    <li><a href="sco.html">SCO</a></li>
                                    <li><a href="mobile-app.html">Mobile App</a></li>
                                    <li><a href="ecommerce-website.html">E-Commerce Website</a></li>
                                    <li><a href="social-media-marketing.html">Social Media Marketing</a></li>
                                    <li><a href="performance-marketing.html">Performance Marketing</a></li>
                                    <li><a href="ecommerce-marketing.html">E-commerce Marketing</a></li>
                                    <li><a href="ai-influencers.html">AI Influencers</a></li>
                                    <li><a href="ai-agents.html">AI Agents</a></li>
                                    <li><a href="data-migration.html">Data Migration</a></li>
                                    <li><a href="managed-support.html">Managed Support</a></li>
                                    <li><a href="custom-development.html">Customise</a></li>
                                    <li><a href="chatbot.html">ChatBot</a></li>
                                    <li><a href="setup-implementation.html">setup & Implementation</a></li>
                                    <li><a href="employee-Training.html">Employee training</a></li>
                                 
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-6 col-xl-auto">
                        <div class="widget footer-widget widget widget_nav_menu footer-widget">
                             <h3 class="widget_title">More</h3>
                             <div class="menu-all-pages-container">
                                <ul class="menu">
                                    
                                    <li><a href="lead-generation.html">Lead Generation</a></li>
                                    <li><a href="inbound-content.html">Inbound Content Marketing</a></li>
                                    <li><a href="cro.html">CRO</a></li>
                                    <li><a href="endtoend-support.html">End-to-End Support</a></li>
                                    <li><a href="cloud-telephony.html">Cloud Telephony</a></li>
                                    <li><a href="internet-lease-line.html">Internet Lease Line (Guidelines)</a></li>
                                    <li><a href="sip-trunk.html">SIP Trunk</a></li>
                                    <li><a href="mpsl.html">MPLS</a></li>
                                    <li><a href="celebrity-endorsements.html">Celebrity Endorsements</a></li>
                                    <li><a href="print-media-marketing.html">Print Media Marketing</a></li>
                                    <li><a href="event-marketing.html">Event Marketing</a></li>
                                    <li><a href="exhibition-marketing.html">Exhibition Marketing</a></li>
                                    <li><a href="ugcsocial-media.html">UGC & Social Media Videos</a></li>
                                    <li><a href="commercial-corporate.html">Commercial & Corporate Videos</a></li>
                                    <li><a href="ecommerce-product-videos.html">E-Commerce & Product Videos</a></li>
                                    <li><a href="high-production.html">High-Production Cinematic Content</a></li>
                                 
                                </ul>
                            </div>
                           <!--  <h5 class="widget_title">How can we help ?</h5>
                                             <h1 class="widget_title"> <a href="tel:9716813099" class="footer-contact_link">971 681 3099</a></h1> -->
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="copyright-wrap bg-title">
            <div class="container">
                <div class="row justify-content-between align-items-center">
                    <div class="col-lg-6">
                        <p class="copyright-text">Copyright <i class="fal fa-copyright"></i> 2024 <a href="https://techbliss.in">techbliss.in</a>. All Rights Reserved.</p>
                    </div>
                    <div class="col-lg-6 text-end d-none d-lg-block">
                        <div class="footer-links">
                            <ul>
                                <li><a href="#">Terms & Condition</a></li>
                               
                               
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
    </footer>	`;

    // Append the footer content directly to the footer element
    footer.innerHTML = content2;
  } else {
    console.log("Footer element not found!");
  }
});



