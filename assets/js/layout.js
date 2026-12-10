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
                                                  <a class="icon-masking" href="/index.html"><h3 class="widget_title" style="color:#ffff;">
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
                                                          <a href="tel:+91 9716813099" class="footer-contact_link"> +91 9716813099</a>
                                                      </div>
                                                  </div>
                                                  <div class="footer-contact">
                                                      <div class="footer-contact_icon">
                                                          <i class="fas fa-envelope"></i>
                                                      </div>
                                                      <div class="media-body">
                                                          <span class="footer-contact_text">Mail Us On:</span>
                                                          <a href="mailto:ansh@techbliss.in" class="footer-contact_link">ansh@techbliss.in</a>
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
                                                  <h3 class="widget_title">How can we help ?</h3>
                                                                   <p class="widget_title mb-0"> <a href="tel:+91  9716813099" class="footer-contact_link">+91  9716813099</a></p>
                                                                   <div class="th-social mt-3">
                                                          <a href="https://www.facebook.com/GoGApps" target="_blank" rel="noopener" aria-label="TechBliss Solutions on Facebook"><i class="fab fa-facebook-f"></i></a>
                                                        <!-- <a href="https://twitter.com/" target="_blank"><i class="fab fa-x-twitter"></i></a> -->
                                                          <a href="https://www.linkedin.com/company/techbliss-solutions/posts/" target="_blank" rel="noopener" aria-label="TechBliss Solutions on LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                                                          <a href="https://www.instagram.com/techblisssolutions" target="_blank" rel="noopener" aria-label="TechBliss Solutions on Instagram"><i class="fab fa-instagram"></i></a>
                                                        <!--  <a href="https://www.whatsapp.com/" target="_blank"><i class="fab fa-whatsapp"></i></a> -->
                                                          <a href="https://www.youtube.com/@techbliss-solutions" target="_blank" rel="noopener" aria-label="TechBliss Solutions on YouTube"><i class="fab fa-youtube"></i></a>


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
    <li><a href="google-workspace-comparison.html">Compare Google Workspace Plans</a></li>
    <li><a href="microsoft-365.html">Microsoft 365</a></li>
    <li><a href="m365-comparison.html">Compare Microsoft 365 Plans</a></li>
    <li><a href="zoho-mail.html">Zoho Mail</a></li>
    <li><a href="hybrid.html">Hybrid Mail</a></li>
    <li><a href="crm.html">CRM</a></li>
    <li><a href="ai-solution.html">AI Solution</a></li>
    <li><a href="google-cloud-platform.html">GCP</a></li>
    <li><a href="microsoft-azure.html">Microsoft Azure</a></li>
    <li><a href="aws.html">Amazon Web Services</a></li>
    <li><a href="hybrid-cloud.html">Hybrid Cloud</a></li>
    <li><a href="data-security.html">Data Security</a></li>
    <li><a href="network-security.html">Network Security</a></li>
    <li><a href="backup-archiving.html">Backup & Archiving</a></li>
    <li><a href="home-cyber-security.html">Cyber Security</a></li>
</ul>

                                                  </div>
                                              </div>
                                          </div>
                                          <div class="col-md-6 col-xl-auto">
                                              <div class="widget widget_nav_menu footer-widget">
                                                  <h3 class="widget_title">SERVICES</h3>
                                                  <div class="menu-all-pages-container">
                                                    <ul class="menu">
    <li><a href="seo.html">SEO</a></li>
    <li><a href="website.html">Website</a></li>
    <li><a href="chatbot.html">ChatBot</a></li>
    <li><a href="graphics.html">Graphics</a></li>
    <li><a href="ai-agents.html">AI Agents</a></li>
    <li><a href="custom-development.html">Customise</a></li>
    <li><a href="mobile-app.html">Mobile App</a></li>
    <li><a href="ai-influencers.html">AI Influencers</a></li>
    <li><a href="data-migration.html">Data Migration</a></li>
    <li><a href="managed-support.html">Managed Support</a></li>
    <li><a href="employee-Training.html">Employee training</a></li>
    <li><a href="ecommerce-website.html">E-Commerce Website</a></li>
    <li><a href="ecommerce-marketing.html">E-commerce Marketing</a></li>
    <li><a href="performance-marketing.html">Performance Marketing</a></li>
    <li><a href="social-media-marketing.html">Social Media Marketing</a></li>
    <li><a href="setup-implementation.html">setup & Implementation</a></li>
</ul>

                                                  </div>
                                              </div>
                                          </div>
                                          <div class="col-md-6 col-xl-auto">
                                              <div class="widget footer-widget widget widget_nav_menu footer-widget">
                                                   <h3 class="widget_title">More</h3>
                                                   <div class="menu-all-pages-container">
                                                      <ul class="menu">
    <li><a href="cro.html">CRO</a></li>
    <li><a href="mpsl.html">MPLS</a></li>
    <li><a href="sip-trunk.html">SIP Trunk</a></li>
    <li><a href="lead-generation.html">Lead Generation</a></li>
    <li><a href="cloud-telephony.html">Cloud Telephony</a></li>
    <li><a href="event-marketing.html">Event Marketing</a></li>
    <li><a href="endtoend-support.html">End-to-End Support</a></li>
    <li><a href="exhibition-marketing.html">Exhibition Marketing</a></li>
    <li><a href="print-media-marketing.html">Print Media Marketing</a></li>
    <li><a href="celebrity-endorsements.html">Celebrity Endorsements</a></li>
    <li><a href="inbound-content.html">Inbound Content Marketing</a></li>
    <li><a href="ugcsocial-media.html">UGC & Social Media Videos</a></li>
    <li><a href="ecommerce-product-videos.html">E-Commerce & Product Videos</a></li>
    <li><a href="commercial-corporate.html">Commercial & Corporate Videos</a></li>
    <li><a href="internet-lease-line.html">Internet Lease Line (Guidelines)</a></li>
    <li><a href="high-production.html">High-Production Cinematic Content</a></li>
</ul>

                                                  </div>
                                                 <!--  <h5 class="widget_title">How can we help ?</h5>
                                                                   <h1 class="widget_title"> <a href="tel:+91  9716813099" class="footer-contact_link">+91  9716813099</a></h1> -->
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
                                              <p class="copyright-text">Copyright <i class="fal fa-copyright"></i> 2026 <a href="https://techbliss.in">techbliss.in</a>. All Rights Reserved.</p>
                                          </div>
                                          <div class="col-lg-6 text-end d-none d-lg-block">
                                              <div class="footer-links">
                                                  <ul>
                                                      <li><a href="terms-and-conditions.html">Terms & Condition</a></li>
                                                     
                                                     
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
/*header  */
let header = document.querySelector(".header");

if (header) {
  let content1 = `  <!-- header start -->
<!--==============================
    Mobile Menu
============================== -->
<div class="th-menu-wrapper">
    <div class="th-menu-area text-center">
        <button class="th-menu-toggle" aria-label="Close menu"><i class="fal fa-times"></i></button>
        <div class="mobile-logo">
            <a class="icon-masking" href="/index.html"><span data-mask-src="/assets/img/logo.png" class="mask-icon"></span><img src="/assets/img/logo.png" alt="TechBliss Solutions"></a>
        </div>

        <div class="th-mobile-menu">
            <ul>
                <li class="menu-item-has-children">
                    <a href="#">Company</a>
                    <ul class="sub-menu">
                        <li><a href="about.html">About Us</a></li>
                        <li><a href="partner.html">Partners</a></li>
                        <li><a href="career.html">Careers</a></li>
                        <li><a href="contact.html">Contact Us</a></li>
                    </ul>
                </li>
                <li class="menu-item-has-children mega-menu-wrap">
                    <a href="#">Product</a>
                    <ul class="mega-menu">
                        <li><a href="#">Communication</a>
                            <ul>
                                <li class="menu-item-has-children">
                                    <a href="google-workspace.html">Google Workspace</a>
                                    <ul>
                                        <li><a href="google-workspace-comparison.html">Compare Plans</a></li>
                                        <li><a href="google-workspace-pricing.html">Pricing</a></li>
                                        <li><a href="google-workspace-business-standard.html">Business Standard</a></li>
                                        <li><a href="google-workspace-business-plus.html">Business Plus</a></li>
                                        <li class="menu-item-has-children">
                                            <a href="google-workspace/india/google-workspace-reseller-india.html">Cities</a>
                                            <ul>
                                                <li><a href="google-workspace/india/google-workspace-reseller-india.html">Pan-India Reseller</a></li>
                                                <li><a href="google-workspace-reseller.html">Delhi NCR Reseller</a></li>
                                                <li><a href="google-workspace/google-workspace-reseller-noida.html">Noida Reseller</a></li>
                                                <li><a href="google-workspace/google-workspace-renewal-noida.html">Noida Renewal</a></li>
                                                <li><a href="google-workspace/google-workspace-reseller-gurgaon.html">Gurgaon Reseller</a></li>
                                                <li><a href="google-workspace/google-workspace-renewal-gurgaon.html">Gurgaon Renewal</a></li>
                                                <li><a href="google-workspace/google-workspace-reseller-ghaziabad.html">Ghaziabad Reseller</a></li>
                                                <li><a href="google-workspace/google-workspace-renewal-ghaziabad.html">Ghaziabad Renewal</a></li>
                                                <li><a href="google-workspace/google-workspace-reseller-east-delhi.html">East Delhi Reseller</a></li>
                                                <li><a href="google-workspace/google-workspace-renewal-east-delhi.html">East Delhi Renewal</a></li>
                                                <li><a href="google-workspace/google-workspace-reseller-delhi.html">Delhi Reseller</a></li>
                                                <li><a href="google-workspace/google-workspace-renewal-delhi.html">Delhi Renewal</a></li>
                                                <li><a href="google-workspace/google-workspace-reseller-mumbai.html">Mumbai Reseller</a></li>
                                                <li><a href="google-workspace/google-workspace-renewal-mumbai.html">Mumbai Renewal</a></li>
                                                <li><a href="google-workspace/google-workspace-reseller-bangalore.html">Bangalore Reseller</a></li>
                                                <li><a href="google-workspace/google-workspace-renewal-bangalore.html">Bangalore Renewal</a></li>
                                            </ul>
                                        </li>
                                    </ul>
                                </li>
                                <li class="menu-item-has-children">
                                    <a href="microsoft-365.html">Microsoft 365</a>
                                    <ul>
                                        <li><a href="m365-comparison.html">Compare Plans</a></li>
                                        <li><a href="microsoft-365-business-standard.html">Business Standard</a></li>
                                        <li><a href="microsoft-365-business-premium.html">Business Premium</a></li>
                                        <li><a href="microsoft-365-enterprise-e3.html">Enterprise E3</a></li>
                                        <li class="menu-item-has-children">
                                            <a href="microsoft-365/microsoft-365-reseller-noida.html">Cities</a>
                                            <ul>
                                                <li><a href="microsoft-365/microsoft-365-reseller-noida.html">Noida Reseller</a></li>
                                                <li><a href="microsoft-365/microsoft-365-renewal-noida.html">Noida Renewal</a></li>
                                                <li><a href="microsoft-365/microsoft-365-reseller-gurgaon.html">Gurgaon Reseller</a></li>
                                                <li><a href="microsoft-365/microsoft-365-renewal-gurgaon.html">Gurgaon Renewal</a></li>
                                                <li><a href="microsoft-365/microsoft-365-reseller-ghaziabad.html">Ghaziabad Reseller</a></li>
                                                <li><a href="microsoft-365/microsoft-365-renewal-ghaziabad.html">Ghaziabad Renewal</a></li>
                                                <li><a href="microsoft-365/microsoft-365-reseller-east-delhi.html">East Delhi Reseller</a></li>
                                                <li><a href="microsoft-365/microsoft-365-renewal-east-delhi.html">East Delhi Renewal</a></li>
                                                <li><a href="microsoft-365/microsoft-365-reseller-delhi.html">Delhi Reseller</a></li>
                                                <li><a href="microsoft-365/microsoft-365-renewal-delhi.html">Delhi Renewal</a></li>
                                                <li><a href="microsoft-365/microsoft-365-reseller-mumbai.html">Mumbai Reseller</a></li>
                                                <li><a href="microsoft-365/microsoft-365-renewal-mumbai.html">Mumbai Renewal</a></li>
                                                <li><a href="microsoft-365/microsoft-365-reseller-bangalore.html">Bangalore Reseller</a></li>
                                                <li><a href="microsoft-365/microsoft-365-renewal-bangalore.html">Bangalore Renewal</a></li>
                                            </ul>
                                        </li>
                                    </ul>
                                </li>
                                <li><a href="zoho-mail.html">Zoho Mail</a></li>
                                <li><a href="hybrid.html">Hybrid Mail</a></li>
                            </ul>
                        </li>
                        <li><a href="#">Security</a>
                            <ul>
                                <li><a href="home-cyber-security.html">Cyber Security (end-point)</a></li>
                                <li><a href="data-security.html">Data Security</a></li>
                                <li><a href="network-security.html">Network Security</a></li>
                                <li><a href="backup-archiving.html">Backup &amp; Archiving</a></li>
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
                                <!--<li><a href="crm.html">CRM (zoho, odoo, freshworks, leadsquare)</a></li>-->
                                <li><a href="crm.html">CRM </a></li>
                                <li><a href="erp-solutions.html">ERP Solutions</a></li>
                                <li><a href="saas-solutions.html">SaaS Solutions</a></li>
                                <li><a href="ai-solutions.html">AI Solutions</a></li>
                            </ul>
                        </li>
                    </ul>
                </li>
                <li class="menu-item-has-children mega-menu-wrap">
                    <a href="#">Services</a>
                    <ul class="mega-menu">
                        <li><a href="#">Design &amp; Develop</a>
                            <ul>
                                <li><a href="website.html">Website</a></li>
                                <li><a href="graphics.html">Graphics</a></li>
                                <li><a href="mobile-app.html">Mobile App</a></li>
                                <li><a href="ecommerce-website.html">E-Commerce Website</a></li>
                            </ul>
                        </li>
                        <li><a href="#">Digital Marketing</a>
                            <ul>
                               <li><a href="seo.html">SEO</a></li>
                                <li><a href="social-media-marketing.html">Social Media Marketing</a></li>
                                <li><a href="performance-marketing.html">Performance Marketing</a></li>
                                <li><a href="ecommerce-marketing.html">E-commerce Marketing</a></li>
                            </ul>
                        </li>
                        <li><a href="#">Technical Support</a>
                            <ul>
                                <li><a href="setup-implementation.html">Setup &amp; Implementation</a></li>
                                <li><a href="data-migration.html">Data Migration</a></li>
                                <li><a href="managed-support.html">Managed Support</a></li>
                                <li><a href="employee-training.html">Employee Training</a></li>
                            </ul>
                 b       </li>
                        <li><a href="#">AI Automation</a>
                            <ul>
                                <li><a href="chatbot.html">ChatBot (AI &amp; WhatsApp)</a></li>
                                <li><a href="ai-agents.html">AI Agents</a></li>
                                <li><a href="ai-influencers.html">AI Influencers</a></li>
                                <li><a href="custom-development.html">Customise</a></li>
                            </ul>
                        </li>
                    </ul>
                </li>
                <li class="menu-item-has-children">
                    <a href="#">More</a>
                    <ul class="sub-menu">
                        <li class="menu-item-has-children">
                            <a href="#">Business Growth</a>
                            <ul>
                                <li><a href="lead-generation.html">Lead Generation</a></li>
                                <li><a href="inbound-content.html">Inbound Content Marketing</a></li>
                                <li><a href="cro.html">CRO</a></li>
                                <li><a href="endtoend-support.html">End-to-End Support</a></li>
                            </ul>
                        </li>
                        <li class="menu-item-has-children">
                            <a href="#">Telecom</a>
                            <ul>
                                <li><a href="cloud-telephony.html">Cloud Telephony (IVR)</a></li>
                                <li><a href="internet-lease-line.html">Internet Lease Line (Guidelines)</a></li>
                                <li><a href="sip-trunk.html">SIP Trunk</a></li>
                                <li><a href="mpsl.html">MPLS</a></li>
                            </ul>
                        </li>
                        <li class="menu-item-has-children">
                            <a href="#">Public Relations</a>
                            <ul>
                                <li><a href="print-media-marketing.html">Print Media Marketing</a></li>
                                <li><a href="celebrity-endorsements.html">Celebrity Endorsements</a></li>
                                <li><a href="event-marketing.html">Event Marketing</a></li>
                                <li><a href="exhibition-marketing.html">Exhibition Marketing</a></li>
                            </ul>
                        </li>
                        <li class="menu-item-has-children">
                            <a href="#">Video Production</a>
                            <ul>
                                <li><a href="ugcsocial-media.html">UGC &amp; Social Media Videos</a></li>
                                <li><a href="commercial-corporate.html">Commercial &amp; Corporate Videos</a></li>
                                <li><a href="high-production.html">High-Production Cinematic Content</a></li>
                                <li><a href="ecommerce-product-videos.html">E-Commerce &amp; Product Videos</a></li>
                            </ul>
                        </li>
                    </ul>
                </li>
                <li class="menu-item-has-children">
                    <a href="#">Resources</a>
                    <ul class="sub-menu">
                        <li><a href="https://techbliss.in/blog/">Blog</a></li>
                    </ul>
                </li>
            </ul>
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
                            <a class="icon-masking" href="/index.html"><span data-mask-src="/assets/img/logo.png" class="mask-icon"></span><img src="/assets/img/logo.png" alt="TechBliss Solutions"></a>
                        </div>
                    </div>
                    <div class="col-auto">
                        <nav class="main-menu d-none d-lg-inline-block">
                            <ul>
                                <li class="menu-item-has-children">
                                    <a href="#">Company</a>
                                    <ul class="sub-menu">
                                        <li><a href="about.html">About Us</a></li>
                                        <li><a href="career.html">Careers</a></li>
                                        <li><a href="partner.html">Partners</a></li>
                                        <li><a href="contact.html">Contact Us</a></li>
                                    </ul>
                                </li>
                                <li class="menu-item-has-children mega-menu-wrap">
                                    <a href="#">Product</a>
                                    <ul class="mega-menu">
                                        <li><a href="#">Communication</a>
                                            <ul>
                                                <li class="menu-item-has-children">
                                                    <a href="google-workspace.html">Google Workspace</a>
                                                    <ul class="sub-menu">                                                   
                                                        <li><a href="google-workspace-comparison.html">Compare Plans</a></li>
                                                        <li><a href="google-workspace-pricing.html">Pricing</a></li>
                                                        <li><a href="google-workspace-business-standard.html">Business Standard</a></li>
                                                        <li><a href="google-workspace-business-plus.html">Business Plus</a></li>
                                                    </ul>
                                                </li>
                                                <li class="menu-item-has-children">
                                                    <a href="microsoft-365.html">Microsoft 365</a>
                                                    <ul class="sub-menu">
                                                        <li><a href="m365-comparison.html">Compare Plans</a></li>
                                                        <li><a href="microsoft-365-business-standard.html">Business Standard</a></li>
                                                        <li><a href="microsoft-365-business-premium.html">Business Premium</a></li>
                                                        <li><a href="microsoft-365-enterprise-e3.html">Enterprise E3</a></li>
                                                    </ul>
                                                </li>
                                                <li><a href="zoho-mail.html">Zoho Mail</a></li>
                                                <li><a href="hybrid.html">Hybrid Mail</a></li>
                                            </ul>
                                        </li>
                                        <li><a href="#">Security</a>
                                            <ul>
                                                <li><a href="home-cyber-security.html">Cyber Security (end-point)</a></li>
                                                <li><a href="data-security.html">Data Security</a></li>
                                                <li><a href="network-security.html">Network Security</a></li>
                                                <li><a href="backup-archiving.html">Backup &amp; Archiving</a></li>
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
                                                <li><a href="crm.html">CRM</a></li>
                                                <li><a href="erp-solutions.html">ERP Solutions</a></li>
                                                <li><a href="saas-solutions.html">SaaS Solutions</a></li>
                                                <li><a href="ai-solutions.html">AI Solutions</a></li>
                                            </ul>
                                        </li>
                                    </ul>
                                </li>
                                <li class="menu-item-has-children mega-menu-wrap">
                                    <a href="#">Services</a>
                                    <ul class="mega-menu">
                                        <li><a href="#">Design &amp; Develop</a>
                                            <ul>
                                                <li><a href="website.html">Website</a></li>
                                                <li><a href="graphics.html">Graphics</a></li>
                                                <li><a href="mobile-app.html">Mobile App</a></li>
                                                <li><a href="ecommerce-website.html">E-Commerce Website</a></li>
                                            </ul>
                                        </li>
                                        <li><a href="#">Digital Marketing</a>
                                            <ul>
                                                <li><a href="seo.html">SEO</a></li>
                                                <li><a href="social-media-marketing.html">Social Media Marketing</a></li>
                                                <li><a href="performance-marketing.html">Performance Marketing</a></li>
                                                <li><a href="ecommerce-marketing.html">E-commerce Marketing</a></li>
                                            </ul>
                                        </li>
                                        <li><a href="#">Technical Support</a>
                                            <ul>
                                                <li><a href="setup-implementation.html">Setup &amp; Implementation</a></li>
                                                <li><a href="data-migration.html">Data Migration</a></li>
                                                <li><a href="managed-support.html">Managed Support</a></li>
                                                <li><a href="employee-training.html">Employee Training</a></li>
                                            </ul>
                                        </li>
                                        <li><a href="#">AI Automation</a>
                                            <ul>
                                                <li><a href="chatbot.html">ChatBot (AI &amp; WhatsApp)</a></li>
                                                <li><a href="ai-agents.html">AI Agents</a></li>
                                                <li><a href="ai-influencers.html">AI Influencers</a></li>
                                                <li><a href="custom-development.html">Customise</a></li>
                                            </ul>
                                        </li>
                                    </ul>
                                </li>
                                <li class="menu-item-has-children mega-menu-wrap">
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
                                                <li><a href="cloud-telephony.html">Cloud Telephony (IVR)</a></li>
                                                <li><a href="internet-lease-line.html">Internet Lease Line (Guidelines)</a></li>
                                                <li><a href="sip-trunk.html">SIP Trunk</a></li>
                                                <li><a href="mpsl.html">MPLS</a></li>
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
                                                <li><a href="ugcsocial-media.html">UGC &amp; Social Media Videos</a></li>
                                                <li><a href="commercial-corporate.html">Commercial &amp; Corporate Videos</a></li>
                                                <li><a href="high-production.html">High-Production Cinematic Content</a></li>
                                                <li><a href="ecommerce-product-videos.html">E-Commerce &amp; Product Videos</a></li>
                                            </ul>
                                        </li>
                                    </ul>
                                </li>
                                <li class="menu-item-has-children">
                                    <a href="#">Resources</a>
                                    <ul class="sub-menu">
                                        <li><a href="https://techbliss.in/blog/">Blog</a></li>
                                    </ul>
                                </li>
                            </ul>
                        </nav>
                        <button type="button" class="th-menu-toggle d-block d-lg-none" aria-label="Open menu"><i class="far fa-bars"></i></button>
                    </div>
                    <div class="col-auto d-none d-xl-inline-block">
                        <div class="th-header-cta">
                            <a href="tel:+919716813099" class="th-header-cta_phone"><i class="fas fa-phone"></i> +91 9716813099</a>
                            <a href="#contact" class="th-btn style-radius th-header-cta_btn showPopupBtn" data-key="Get a Quote">Get a Quote</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</header>
 <!-- header end -->
`;

  // Append the footer content directly to the footer element
  header.innerHTML = content1;

  // Initialize the mobile menu plugin now, right after its markup exists —
  // main.js may have already run $(".th-menu-wrapper").thmobilemenu() before
  // this content existed, so it has to be (re)bound here regardless of script order.
  if (window.jQuery && jQuery.fn.thmobilemenu) {
    jQuery(header).find(".th-menu-wrapper").thmobilemenu();
  }
} else {
  console.log("Header element not found!");
}

/* Product contact strip — used to live above the header; moved to right
   after the hero (Digisoft's actual pattern) instead. Pages built by
   landing-render.js (reseller/renewal/plan pages) get it inline from that
   file's own renderer. This block only covers the handful of custom/static
   Google Workspace + Microsoft 365 pages that DON'T go through
   landing-render.js (comparison, education, hub pages) — for those, insert
   the strip as a plain DOM sibling right after the page's hero section. */
if (!document.querySelector(".th-contact-strip")) {
  const path = window.location.pathname.toLowerCase();
  let stripProduct = null;
  if (path.indexOf("google-workspace") !== -1 || path.indexOf("g-suit") !== -1) {
    stripProduct = "Google Workspace (Formerly G Suite)";
  } else if (path.indexOf("microsoft-365") !== -1 || path.indexOf("m365") !== -1) {
    stripProduct = "Microsoft 365";
  }

  // Only fires on pages with no #landing-* container — landing-render.js
  // pages build their own strip inline and set this same flag itself.
  if (stripProduct && !document.querySelector('[id^="landing-"]')) {
    let strip = document.createElement("div");
    strip.className = "th-contact-strip";
    strip.innerHTML = `
      <div class="container th-container4 th-contact-strip_row">
        <span class="th-contact-strip_product">${stripProduct}</span>
        <span class="th-contact-strip_contact">
          <a href="tel:+919716813099"><i class="fas fa-phone"></i> +91 9716813099</a>
          <a href="mailto:ansh@techbliss.in"><i class="fas fa-envelope"></i> ansh@techbliss.in</a>
        </span>
      </div>`;
    // First element inside <main> is always the page's hero, across every
    // page style on the site (breadcumb-wrapper, m365-hero, etc.) — insert
    // right after it rather than hardcoding a hero class name.
    let main = document.querySelector("main");
    let heroEl = main && main.firstElementChild;
    if (heroEl) {
      heroEl.insertAdjacentElement("afterend", strip);
    } else if (main) {
      main.prepend(strip);
    }
  }
}

/*sidebar */
let sidebar = document.querySelector(".sidebar");

if (sidebar) {
  let content2 = `
      <aside class="sidebar-area">
          <div class="widget widget_download">
              <h4 class="widget_title" id="appoint-form">Download Brochure</h4>
              <div class="download-widget-wrap" id="appoint-form">
                  <a class="th-btn showPopupBtn" data-key="download broucher" id="appoint-form">
                      <i class="fa-light fa-file-pdf me-2"></i>DOWNLOAD PDF
                  </a>
              </div>
          </div>
          <div class="widget widget_banner">
              <div class="widget-banner">
                  <span class="text"></span>
                  <h2 class="title"></h2>
                  <a class="th-btn style3 showPopupBtn"data-key="talk to us">
                      Talk to us<i class="fas fa-arrow-right ms-2"></i>
                  </a>
              </div>
          </div>
      </aside>
  `;

  let mySidebar = document.createElement("div");
  mySidebar.innerHTML = content2;
  sidebar.append(mySidebar);

  // ✅ Fix Background Image Issue
  let bannerWidget = mySidebar.querySelector(".widget_banner");
  if (bannerWidget) {
    bannerWidget.style.backgroundImage =
      "url('/assets/img/gallery/gws-contect.png')";
    bannerWidget.style.backgroundSize = "cover";
    bannerWidget.style.backgroundPosition = "center";
  }
} else {
  console.log("Sidebar element not found!");
}

/* ElevenLabs voice bot — commented out site-wide (replaced by LeadConnector WhatsApp chat widget below)
if (!document.querySelector("elevenlabs-convai")) {
  let convai = document.createElement("elevenlabs-convai");
  convai.setAttribute("agent-id", "agent_2201kysjb247e45sqr35f50jhs5k");
  document.body.appendChild(convai);

  let convaiScript = document.createElement("script");
  convaiScript.src = "https://unpkg.com/@elevenlabs/convai-widget-embed";
  convaiScript.async = true;
  document.body.appendChild(convaiScript);
}
*/

/* LeadConnector (GoHighLevel) WhatsApp chat widget — site-wide, injected once here so every page gets it */
if (!document.querySelector('script[data-widget-id="6985afb7e64c736555927eea"]')) {
  let lcWidget = document.createElement("script");
  lcWidget.src = "https://widgets.leadconnectorhq.com/loader.js";
  lcWidget.setAttribute("data-resources-url", "https://widgets.leadconnectorhq.com/chat-widget/loader.js");
  lcWidget.setAttribute("data-widget-id", "6985afb7e64c736555927eea");
  document.body.appendChild(lcWidget);
}

/* Floating social bar — site-wide, docked to the right edge, vertically
   centered. Peeks in half-visible by default, slides fully into view on
   hover/focus/touch so it never permanently blocks page content. */
if (!document.querySelector(".th-social-float")) {
  let socialFloat = document.createElement("div");
  socialFloat.className = "th-social-float";
  socialFloat.innerHTML = `
    <a href="https://www.instagram.com/techblisssolutions" target="_blank" rel="noopener" aria-label="TechBliss Solutions on Instagram" class="th-social-float_item th-social-float_instagram"><i class="fab fa-instagram"></i></a>
    <a href="https://www.facebook.com/GoGApps" target="_blank" rel="noopener" aria-label="TechBliss Solutions on Facebook" class="th-social-float_item th-social-float_facebook"><i class="fab fa-facebook-f"></i></a>
    <a href="https://www.linkedin.com/company/techbliss-solutions/posts/" target="_blank" rel="noopener" aria-label="TechBliss Solutions on LinkedIn" class="th-social-float_item th-social-float_linkedin"><i class="fab fa-linkedin-in"></i></a>
    <a href="https://wa.me/919716813099" target="_blank" rel="noopener" aria-label="Chat with TechBliss Solutions on WhatsApp" class="th-social-float_item th-social-float_whatsapp"><i class="fab fa-whatsapp"></i></a>
  `;
  document.body.appendChild(socialFloat);
}

});
