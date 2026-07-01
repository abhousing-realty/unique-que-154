;(function(){
  'use strict';

  // ─── Nav ───
  var header=document.getElementById('header');
  window.addEventListener('scroll',function(){
    header.classList.toggle('scrolled',window.pageYOffset>20);
  });

  var navToggle=document.getElementById('navToggle');
  var navLinks=document.getElementById('navLinks');
  if(navToggle&&navLinks){
    navToggle.addEventListener('click',function(){
      var open=navLinks.classList.toggle('open');
      navToggle.classList.toggle('active');
      document.body.style.overflow=open?'hidden':'';
    });
    navLinks.querySelectorAll('.nav-link').forEach(function(l){
      l.addEventListener('click',function(){
        navLinks.classList.remove('open');
        navToggle.classList.remove('active');
        document.body.style.overflow='';
      });
    });
  }

  // ─── Reveal Observer ───
  var observer=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}
    });
  },{threshold:.1});
  document.querySelectorAll('.reveal').forEach(function(el){observer.observe(el)});

  // ─── FAQ ───
  window.toggleFAQ=function(el){
    var item=el.closest('.faq-item');
    var open=item.classList.contains('open');
    item.closest('.faq-list').querySelectorAll('.faq-item.open').forEach(function(o){o.classList.remove('open')});
    if(!open)item.classList.add('open');
  };

  // ─── Location Accordion ───
  window.toggleLoc=function(el){
    el.closest('.loc-cat').classList.toggle('open');
  };

  // ─── Amenities Toggle ───
  var btnAmenities=document.getElementById('btnAmenities');
  if(btnAmenities){
    btnAmenities.addEventListener('click',function(){
      var h=document.querySelectorAll('.hidden-am');
      var vis=h[0]&&h[0].style.display!='block';
      h.forEach(function(el){el.style.display=vis?'block':'none'});
      btnAmenities.textContent=vis?'Show Less':'View All 22 Amenities';
    });
  }

  // ─── Gallery Toggle ───
  var btnGallery=document.getElementById('btnGallery');
  if(btnGallery){
    btnGallery.addEventListener('click',function(){
      var h=document.querySelectorAll('.hidden-gal');
      var vis=h[0]&&h[0].style.display!='block';
      h.forEach(function(el){el.style.display=vis?'block':'none'});
      btnGallery.textContent=vis?'Show Less':'View All 17 Photos';
    });
  }

  // ─── Lightbox ───
  var lb=document.getElementById('lightbox');
  window.openGallery=function(img){
    lb.querySelector('img').src=img.src;
    lb.classList.add('open');
  };
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'){lb.classList.remove('open');closePopup()}
  });

  // ─── Popup ───
  var popup=document.getElementById('popupOverlay');
  window.openPopup=function(source){
    if(window.gtag)gtag('event','open_popup',{popup_source:source,project:'QUE 154'});
    popup.classList.add('open');
    document.body.style.overflow='hidden';
  };
  window.closePopup=function(){
    popup.classList.remove('open');
    document.body.style.overflow='';
    var fb=document.getElementById('popupSuccess');
    if(fb)fb.style.display='none';
    var frm=popup.querySelector('form');
    if(frm)frm.style.display='';
  };
  popup.addEventListener('click',function(e){if(e.target===popup)closePopup()});

  // ─── Form Submit ───
  var submitting=false;
  window.handleForm=function(e,type){
    e.preventDefault();
    if(submitting)return false;
    submitting=true;

    var form=e.target;
    var data={name:form.name.value.trim(),phone:form.phone.value.trim(),email:form.email.value.trim(),unit:form.unit.value};

    var btn=form.querySelector('.btn-primary');
    if(btn){btn.disabled=true;btn.textContent='Submitting...'}

    var leadData={FirstName:data.name||'',ISD:'+91',Phone:data.phone||'',EmailId:data.email||'',Project:'Unique Que In House',PropertyFor:'Buy',Property:'Flat',PropertyType:data.unit||'',LeadSource:'GoogleForm',MailAlert:'Yes',SubmittedAt:new Date().toISOString(),vendor_key:CRM_VENDOR_KEY||''};

    var sheet=typeof SHEET_WEB_APP_URL!=='undefined'?fetch(SHEET_WEB_APP_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(leadData)}).catch(function(){}):Promise.resolve();

    var crm=typeof CRM_API_URL!=='undefined'?fetch(CRM_API_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(leadData)}).catch(function(){}):Promise.resolve();

    Promise.all([sheet,crm]).then(function(){
      if(window.gtag)gtag('event','generate_lead',{currency:'INR',value:1,unit:data.unit,project:'QUE 154'});
      if(type==='popup'){
        form.style.display='none';
        document.getElementById('popupSuccess').style.display='block';
        setTimeout(function(){closePopup()},3000);
      }else{
        form.style.display='none';
        document.getElementById('formSuccess').style.display='block';
      }
    }).catch(function(){
      if(type==='popup'){
        form.style.display='none';
        document.getElementById('popupSuccess').style.display='block';
        setTimeout(function(){closePopup()},3000);
      }else{
        form.style.display='none';
        document.getElementById('formSuccess').style.display='block';
      }
    }).finally(function(){
      submitting=false;
      if(btn){btn.disabled=false;btn.textContent='Submit Inquiry'}
    });
    return false;
  };
})();
