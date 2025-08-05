window.gtranslateSettings = {"default_language":"vi","wrapper_selector":".gtranslate_wrapper"}

//Active for siderMenu
document.addEventListener('DOMContentLoaded', () => {
  const currentPage = window.location.pathname.split('/').pop().replace('.html', ''); 
  const menuItems = document.querySelectorAll('.sider .inner-menu a');

  menuItems.forEach(item => {
    const page = item.getAttribute('data-page');
    if (page) {
      if (
        page === currentPage || 
        (page === 'categories' && currentPage.includes('category')) || 
        (page === 'tours' && currentPage.includes('tour')) || 
        (page === 'order' && currentPage.includes('order')) || 
        (page === 'users' && currentPage.includes('user')) || 
        (page === 'contacts' && currentPage.includes('contact')) || 
        (page === 'settings' && currentPage.includes('setting')) || 
        (page === 'profile' && currentPage.includes('profile')) 
      ) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    }
  });
});

// Menu Mobile 
const buttonMenuMobile=document.querySelector(".header .inner-button-menu")
if(buttonMenuMobile){
    const sider=document.querySelector(".sider")
    const siderOverLay=document.querySelector(".sider-overlay")
    buttonMenuMobile.addEventListener("click",()=>{
        sider.classList.add("active")
        siderOverLay.classList.add("active")
    })
    siderOverLay.addEventListener("click",()=>{
        sider.classList.remove("active")
        siderOverLay.classList.remove("active")
    })
}

// Schedule Section 8
const scheduleSection8=document.querySelector(".section-8 .inner-shedule")
if(scheduleSection8){
    const buttonCreate=scheduleSection8.querySelector(".inner-schedule-create")
    const listItem=scheduleSection8.querySelector(".section-8 form .inner-schedule-list")
    buttonCreate.addEventListener("click",()=>{
        const firstItem=listItem.querySelector(".inner-schedule-item")
        const cloneItem=firstItem.cloneNode(true);
        cloneItem.querySelector("input").value="";

        const body=cloneItem.querySelector(".inner-schedule-body");
        const id=`mce_${Date.now()}`;
        body.innerHTML=`<textarea id="${id}"></textarea>`;
        // cloneItem.querySelector("textarea").value="";
        listItem.appendChild(cloneItem);
        initTinyMCE(`#${id}`)
    })
    // Đóng mở
    listItem.addEventListener("click",(event)=>{
        if(event.target.closest(".inner-more")){
            const item=event.target.closest(".inner-schedule-item")
            if(item){
                item.classList.toggle("hidden")
            }
        }
        //Xóa item
        if(event.target.closest(".inner-remove")){
            const item=event.target.closest(".inner-schedule-item")
            const totalItem=listItem.querySelectorAll(".inner-schedule-item").length;
            if(item && totalItem>1){
                listItem.removeChild(item)
            }
        }
    })

    new Sortable(listItem, {
        handle: '.inner-move', // handle's class
        animation: 150,
        onStart:(event)=>{
            const textarea=event.item.querySelector(".inner-schedule-body textarea");
            const id=textarea.id;
            tinymce.get(id).remove();
        },
        onEnd:(event)=>{
            const textarea=event.item.querySelector(".inner-schedule-body textarea");
            const id=textarea.id;
            initTinyMCE(`#${id}`)
        }
    });
}
//End Schedule Section 8


// Filepond
const listFilePondImage=document.querySelectorAll("[filepond-image]");
if(listFilePondImage.length>0){
    listFilePondImage.forEach(filePondImage => {
        FilePond.registerPlugin(
        // FilePondPluginFileValidateType,
        // FilePondPluginImageExifOrientation,
        FilePondPluginImagePreview,
        FilePondPluginFileValidateType
        // FilePondPluginImageCrop,
        // FilePondPluginImageResize,
        // FilePondPluginImageTransform,
        // FilePondPluginImageEdit
    );
        FilePond.create(filePondImage,{
            labelIdle:"+"
        });
    });
    

}
// Filepond


// Chart1 
const chart1=document.querySelector("#chart1")
if(chart1){
    new Chart(chart1, {
    type: 'line',
    data: {
        labels:['01','02','03','04','05'],
        datasets:[
            {
                label:"Tháng 05/2025",
                data: [9000,6000,7000,8000,3000],
                borderColor:"#36A1EA",
                borderWidth:1.5,
            },
            {
                label:"Tháng 04/2025",
                data: [19000,5000,8000,9000,13000],
                borderColor:"#fe6383",
                borderWidth:1.5,
            }
        ]
    },
    options: {
      plugins:{
        legend: {
        position: 'bottom',
        },    
      },
      scales:{
        x:{
            display:true,
            title:{
                display:true,
                text:"Ngày"
            },
        },
        y:{
            display:true,
            title:{
                display:true,
                text:"Doanh thu(VND)"
            },
        }
      },  
      maintainAspectRatio:false,
    }
  });
}


// Category create form 
const categoryCreateForm=document.querySelector("#category-create-form");
if(categoryCreateForm){
    const validation=new JustValidate('#category-create-form')
    .addField("#name", [
        {
            rule: "required",
            errorMessage: "Vui lòng nhập tên danh mục!"
        },
    ])
    .onSuccess((event)=>{
        const name=event.target.name.value;
        console.log(name)
    });
}
// End Category create form 





// order edit form 
const orderEditForm=document.querySelector("#order-edit-form")
if(orderEditForm){
    const validator = new JustValidate('#order-edit-form');

    validator
    .addField('#fullName', [
    {
      rule: 'required',
      errorMessage:"Vui lòng nhập họ và tên!",
    },
    {
        rule: 'minLength',
        value: 5,
        errorMessage:"Vui lòng nhập ít nhất 5 kí tự!",
    },
    {
        rule: 'maxLength',
        value: 50,
        errorMessage:"Họ tên không đượt vượt quá 50 kí tự!",
    },    
    ])
    .addField('#phone', [
    {
      rule: 'required',
      errorMessage:"Vui lòng nhập số điện thoại!",
    },
    {
        rule: 'customRegexp',
        value: /((\+84|84|0)(3|5|7|8|9))+([0-9]{8})$/,
        errorMessage:"Số điện thoại không đúng định dạng!",
    },
    ])
    .onSuccess(( event ) => {
        const fullName=event.target.fullName.value;
        const phone=event.target.phone.value;

        console.log(fullName)
        console.log(phone)
    }); 

    
}
//End order edit form 


// setting website form 
const settingWebsiteForm=document.querySelector("#order-edit-form")
if(settingWebsiteForm){
    const validator = new JustValidate('#order-edit-form');

    validator
    .addField('#websiteName', [
    {
      rule: 'required',
      errorMessage:"Vui lòng nhập tên website!",
    },
    ])
    .addField('#email', [
    {
      rule: 'email',
      errorMessage:"Email không đúng định dạng!",
    },
    ])
    .onSuccess(( event ) => {
        const websiteName=event.target.websiteName.value;
        console.log(websiteName)
    }); 

    
}
//End setting website form 


// setting account admin create form
const settingAccountAdminCreateForm=document.querySelector("#setting-account-admin-create-form")
if(settingAccountAdminCreateForm){
    const validator = new JustValidate('#setting-account-admin-create-form');

    validator
    .addField('#fullName', [
    {
      rule: 'required',
      errorMessage:"Vui lòng nhập họ tên!",
    },
    {
        rule: 'minLength',
        value: 5,
        errorMessage:"Vui lòng nhập ít nhất 5 kí tự!",
    },
    {
        rule: 'maxLength',
        value: 50,
        errorMessage:"Họ tên không đượt vượt quá 50 kí tự!",
    },    
    ])
    .addField('#email', [
    {
      rule: 'required',
      errorMessage:"Vui lòng nhập email của bạn!",
    },
    {
        rule: 'email',
        errorMessage:"Email không đúng định dạng",
    },
    ])
    .addField('#phone', [
    {
      rule: 'required',
      errorMessage:"Vui lòng nhập số điện thoại!",
    },
    {
        rule: 'customRegexp',
        value: /((\+84|84|0)(3|5|7|8|9))+([0-9]{8})$/,
        errorMessage:"Số điện thoại không đúng định dạng!",
    },
    ])
    .addField('#positionCompany', [
    {
      rule: 'required',
      errorMessage:"Vui lòng nhập chức vụ!",
    },
    ])
    .addField("#password", [
        {
            rule: "required",
            errorMessage: "Vui lòng nhập mật khẩu!"
        },
        {
            rule: "minLength",
            value: 8,
            errorMessage: "Mật khẩu phải chứa ít nhất 8 ký tự!"
        },
        {
            validator: (value) => {
                const regex = /[A-Z]/;
                const result = regex.test(value);
                return result;
            },
            errorMessage: "Mật khẩu phải chứa ký tự viết hoa!"
        },
        {
            validator: (value) => {
                const regex = /[a-z]/;
                const result = regex.test(value);
                return result;
            },
            errorMessage: "Mật khẩu phải chứa ký tự viết thường!"
        },
        {
            validator: (value) => {
                const regex = /[0-9]/;
                const result = regex.test(value);
                return result;
            },
            errorMessage: "Mật khẩu phải chứa chữ số!"
        },
        {
            validator: (value) => {
                const regex = /[^A-Za-z0-9]/;
                const result = regex.test(value);
                return result;
            },
            errorMessage: "Mật khẩu phải chứa ký tự đặc biệt!"
        },
    ])
    .onSuccess(( event ) => {
        const fullName=event.target.fullName.value;
        console.log(fullName)
    }); 
    
    
}
//End setting account admin create form

// setting role create form 
const settingRoleCreateForm=document.querySelector("#setting-role-create-form");
if(settingRoleCreateForm){
    const validation=new JustValidate('#setting-role-create-form')
    .addField("#name", [
        {
            rule: "required",
            errorMessage: "Vui lòng nhập tên nhóm quyền!"
        },
    ])
    .onSuccess((event)=>{
        const name=event.target.name.value;
        console.log(name)
    });
}
// End setting role create form 


// profile edit form
const profileEditForm=document.querySelector("#profile-edit-form")
if(profileEditForm){
    const validator = new JustValidate('#profile-edit-form');

    validator
    .addField('#fullName', [
    {
      rule: 'required',
      errorMessage:"Vui lòng nhập họ tên!",
    },
    {
        rule: 'minLength',
        value: 5,
        errorMessage:"Vui lòng nhập ít nhất 5 kí tự!",
    },
    {
        rule: 'maxLength',
        value: 50,
        errorMessage:"Họ tên không đượt vượt quá 50 kí tự!",
    },    
    ])
    .addField('#email', [
    {
      rule: 'required',
      errorMessage:"Vui lòng nhập email của bạn!",
    },
    {
        rule: 'email',
        errorMessage:"Email không đúng định dạng",
    },
    ])
    .addField('#phone', [
    {
      rule: 'required',
      errorMessage:"Vui lòng nhập số điện thoại!",
    },
    {
        rule: 'customRegexp',
        value: /((\+84|84|0)(3|5|7|8|9))+([0-9]{8})$/,
        errorMessage:"Số điện thoại không đúng định dạng!",
    },
    ])
    
    .onSuccess(( event ) => {
        const fullName=event.target.fullName.value;
        console.log(fullName)
    }); 
    
    
}
//End profile edit form


// profile change password form 
const profileChangePasswordForm = document.querySelector("#profile-change-password-form")
if (profileChangePasswordForm) {
    const validator = new JustValidate('#profile-change-password-form');

    validator
        .addField("#password", [
            {
                rule: "required",
                errorMessage: "Vui lòng nhập mật khẩu của bạn!"
            },
            {
                rule: "minLength",
                value: 8,
                errorMessage: "Mật khẩu phải chứa ít nhất 8 ký tự!"
            },
            {
                validator: (value) => {
                    const regex = /[A-Z]/;
                    const result = regex.test(value);
                    return result;
                },
                errorMessage: "Mật khẩu phải chứa ký tự viết hoa!"
            },
            {
                validator: (value) => {
                    const regex = /[a-z]/;
                    const result = regex.test(value);
                    return result;
                },
                errorMessage: "Mật khẩu phải chứa ký tự viết thường!"
            },
            {
                validator: (value) => {
                    const regex = /[0-9]/;
                    const result = regex.test(value);
                    return result;
                },
                errorMessage: "Mật khẩu phải chứa chữ số!"
            },
            {
                validator: (value) => {
                    const regex = /[^A-Za-z0-9]/;
                    const result = regex.test(value);
                    return result;
                },
                errorMessage: "Mật khẩu phải chứa ký tự đặc biệt!"
            },
        ])
        .addField("#confirmPassword",[
            {
                rule: "required",
                errorMessage: "Vui lòng nhập xác nhận mật khẩu của bạn!"
            },
            {
                validator:(value,fields)=>{
                    const password=fields["#password"].elem.value;
                    return password==value;
                },
                errorMessage: "Mật khẩu xác nhận không khớp!"
            }
        ])
        .onSuccess((event) => {
            const email = event.target.email.value;
            const password = event.target.password.value;
            const rememberPassword=event.target.rememberPassword.checked;
            console.log(email);
            console.log(password);
            console.log(rememberPassword);
        });



}
//End profile change password form 