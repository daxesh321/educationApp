import ImagePicker from 'react-native-image-crop-picker';

export const chooseImage = () => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        ImagePicker.openPicker({
          cropping: true,
          freeStyleCropEnabled: true,
          compressImageMaxWidth: 1000,
          compressImageMaxHeight: 1000,
        })
          .then(image => {
            resolve(image);
          })
          .catch(error => {
            reject(error);
          });
      }, 300);
    });
  };

  export const captureImage = async () => {
    const imageData = await ImagePicker.openCamera({
      cropping: true,
      freeStyleCropEnabled: true,
      compressImageMaxWidth: 1000,
      compressImageMaxHeight: 1000,
    }).then(image => {
      return image;
    });
    return imageData;
  };

  export const getFormData = (imagePath:string,fileName:string)=>{
    let formData = new FormData();
		const uriPart = imagePath ? imagePath?.split(".") : "";
		const fileExtension = uriPart ? uriPart[uriPart?.length - 1] : "";
		const imageType = fileExtension ? `file/${fileExtension}` : "";
		const imageName = `${fileName}.${fileExtension}`;
		formData.append("file", {
			uri: imagePath,
			type: imageType,
			name: imageName
		});
    return formData
  }
  