import {deleteObject, getDownloadURL, ref, uploadBytes} from "firebase/storage";
import {storage} from "./firebase";

/**
 * Dosya yükle (örn: pdf, jpg, png, vs.)
 * @param path Hedef dizin (örnek: 'profiles/user123/')
 * @param file File nesnesi (tarayıcıdan gelen)
 * @returns indirilebilir URL
 */
export const uploadFile = async (
    path: string,
    file: File
): Promise<string> => {
    const fileRef = ref(storage, `${path}/${file.name}`);
    await uploadBytes(fileRef, file);
    const downloadURL = await getDownloadURL(fileRef);
    return downloadURL;
};

/**
 * Dosya sil
 * @param fileUrl silinecek dosyanın tam downloadURL'si
 */
export const deleteFile = async (fileUrl: string): Promise<void> => {
    const fileRef = ref(storage, fileUrl);
    await deleteObject(fileRef);
};
