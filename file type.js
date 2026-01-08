//in this example we upload a file having extension .jpeg, .jpg,.png,.gif
function fileValidation() {
    var fileInput = document.getElementById('file');
    var filepath = fileInput.value;
    //Allowing file type
     var allowedExtensions = /(\.jpg|\.jpeg|\.png|\.gif)$/i;
     if(!allowedExtensions.exec(filepath)) {
        alert('invalid file type');
        fileInput.value = '';
                    return
        false;
    } else {
         // image preview
         if(fileInput.file && fileInput.files[0]) {
            var reader = new FileReader();
            reader.onload = function(e) {
                document.getElementById('imagePreview').innerHTML =
                '<img src="'+ e.target.result +'"/>';
            }
            reader.readAsDataURL(fileInput.files[0]);
            }
        }
}
//uploading the file using .doc/.docx/.odt/.pdf/.tex/.txt/rtf/wps/wks

    
function filevalidation() {
    var fileInput = document.getElementById('file');
   var filePath = fileInput.value;
    //Allowing file type
   var allowedExtensions = /(\.doc|\.docx|\.odt|\.pdf|\.tex|\.txt|\.rtf|\.wps|\.wks|\.wps)$/i;
     if(!allowedExtensions.exec(filePath)) {
        alert('invalid file type');
        fileInput.value = '';
                        return

        false;
     }
    }