window.gtranslateSettings = {"default_language":"vi","wrapper_selector":".gtranslate_wrapper"}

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