import { RootDirectory } from "./directories.js";
import { getPath } from "./paths.js";
import { makingMetadata } from "./metadata.js";
import { checkPerms } from "./permissions.js";


export const fileSystem = RootDirectory;


export function readFile(path) {

    const currentUser = {
        name: "visitor",
        groups: ["visitor"]
    };

    

    const pathToFile = getPath(path);
    

    if (pathToFile === null){
        return null;
    };

    if (pathToFile.type === "directory"){
        return null;
    };

    if (checkPerms(pathToFile, currentUser, "read") === false){
        return null;
    };

    if (pathToFile.type === "file"){
        return pathToFile.contents;
    } else {
        return null;
    }
}

export function listDir(path){

    const pathToFile = getPath(path);

    if (pathToFile === null){
        return null;
    };

    if (pathToFile.children === "null"){
        return null;
    } else {
        return pathToFile.children;
    }

}

export function getThingInfo(path){

    const pathToFile = getPath(path);

    if (pathToFile === null){
        return null;
    };

    return {
        name: pathToFile.name,
        type: pathToFile.type,
        metadata: pathToFile.metadata
    };
}
//Am I coding this while watching youtube stream, yes yes am I. Is that smart, no no its not....oh well

export function createFile(path, content){

    const pathParts = path.split("/");
    const fileName = pathParts.pop();
    const parentPath = pathParts.join("/") || "/";

    const newFile = {
        name: fileName,
        type: "file",
        contents: content,
        metadata: makingMetadata(content, "file")
    };

    if (parentPath === null){
        return null;
    };

    const parentDirectory = getPath(parentPath);
    const currentUser = {
        name: "visitor",
        groups: ["visitor"]
    };
    //the theme I am using is making this so hard to read... but gotta commit to the bit.
    if (checkPerms(parentDirectory, currentUser, "write") === false){
        return null;
    };
    parentDirectory.children[fileName] = newFile;
    return newFile;
    
}

export function createDir(path){

    const pathParts = path.split("/");
    const DirName = pathParts.pop();
    const parentPath = pathParts.join("/") || "/";

    const newDir = {
        name: DirName,
        type: "directory",
        children: {}, 
        metadata: makingMetadata("", "directory")
    };

    const parentDirectory = getPath(parentPath);

    if (parentDirectory === null){
        return null;
    }

    if (parentDirectory.type !== "directory") {
    return null;
    }

    const currentUser = {
        name: "visitor",
        groups: ["visitor"]
    };
    if (checkPerms(parentDirectory, currentUser, "write") === false){
        return null;
    };

    if (parentDirectory.children[DirName] === undefined){
        parentDirectory.children[DirName] = newDir;
        return newDir;
    } else {
        return null
    }
    
}

export function DeleteFile(path){

    const pathParts = path.split("/");
    const fileName = pathParts.pop();
    const parentPath = pathParts.join("/") || "/";

    
    const parentDirectory = getPath(parentPath);

    if (parentDirectory.type !== "directory") {
        return null;
    }

    if (parentPath === null){
        return null;
    }

    if (!parentDirectory.children[fileName]) {
        return null;
    }
    if (parentDirectory.children[fileName].type !== "file") {
        return null;
    }
    const currentUser = {
        name: "visitor",
        groups: ["visitor"]
    };
    if (checkPerms(parentDirectory, currentUser, "write") === false){
        return null;
    };

    delete parentDirectory.children[fileName];
    return true;
    
}

export function DeleteDir(path) {

    const pathParts = path.split("/");
    const DirName = pathParts.pop();
    const parentPath = pathParts.join("/") || "/";
    const parentDirectory = getPath(parentPath);

    if (parentPath === null){
        return null;
    }

    if (parentDirectory.type !== "directory") {
        return null;
    }

    if (!parentDirectory.children[DirName]) {
        return null;
    }
    if (parentDirectory.children[DirName].type !== "directory") {
        return null;
    }

    if (Object.keys(parentDirectory.children[DirName].children).length === 0){

        delete parentDirectory.children[DirName]; 
        return true;

    } else {
        return false;
    }

    
}

export function CopyFile(sourcePath, destinationPath){

    const pathParts = destinationPath.split("/");
    const fileName = pathParts.pop();
    const parentPath = pathParts.join("/") || "/";
    const sourceFileStuff = getPath(sourcePath);

    const parentDirectory = getPath(parentPath);

    if (sourceFileStuff === null){
        return null;
    }

    if (sourceFileStuff.type !== "file") {
        return null;
    }

    if (parentDirectory === null){ 
        return null;
    }

    if (parentDirectory.type !== "directory") {
        return null;
    }

    const currentUser = {
        name: "visitor",
        groups: ["visitor"]
    };
    if (checkPerms(sourceFileStuff, currentUser, "read") === false){
        return null;
    };

    if (checkPerms(parentDirectory, currentUser, "write") === false){
        return null;
    };

    // its fineeeeeee, its all fine (it is in fact not fine)
    const content = sourceFileStuff.contents;

    const FileCopy = {
        name: fileName,
        type: "file",
        contents: content,
        metadata: makingMetadata(content)
    };

    if (parentDirectory.children[fileName] === "") {
        return null
    } else if (parentDirectory.children[fileName] === undefined){
        parentDirectory.children[fileName] = FileCopy;
        return FileCopy;
    } else {
        return null
    }
    

}

export function MoveFile(sourcePath, destinationPath){

    const pathParts = destinationPath.split("/");
    const fileName = pathParts.pop();
    const parentPath = pathParts.join("/") || "/";

    const sourceParts = sourcePath.split("/");
    const sourceFileName = sourceParts.pop();
    const sourceParentPath = sourceParts.join("/") || "/";

    const sourceFileStuff = getPath(sourcePath);
    const sourceParentDirectory = getPath(sourceParentPath);
    const parentDirectory = getPath(parentPath);

    if (sourceFileStuff === null){
        return null;
    }
    if (sourceFileStuff.type !== "file") {
        return null;
    }
    if (sourceParentDirectory === null){ 
        return null;
    }
    if (sourceParentDirectory.type !== "directory") {
        return null;
    }
    if (parentDirectory === null){
        return null;
    }
    if (parentDirectory.type !== "directory") {
        return null;
    }
    if (!fileName){
        return null;
    }
    if (parentDirectory.children[fileName] !== undefined){
        return null;
    }
    const content = sourceFileStuff.contents;

    const currentUser = {
        name: "visitor",
        groups: ["visitor"]
    };

    if (checkPerms(sourceFileStuff, currentUser, "read") === false){
        return null;
    };
    if (checkPerms(sourceParentDirectory, currentUser, "write") === false){
        return null;
    };

    if (checkPerms(parentDirectory, currentUser, "write") === false){
        return null;
    };
    const MovedFile = {
        name: fileName,
        type: "file",
        contents: content,
        metadata: makingMetadata(content)
    };
    parentDirectory.children[fileName] = MovedFile;
    delete sourceParentDirectory.children[sourceFileName];

    return MovedFile;

}


//dying - RAHHHHHHHH WHY DID I DO THIS TO MYSELF RAHHHHHHHHH



export function listDir(path){
    
    const pathParts = path.split("/");
    const DirName = pathParts.pop();
    const parentPath = pathParts.join("/") || "/";
    const parentDirectory = getPath(parentPath);

    if (parentPath === null){
        return null;
    }

    if (parentDirectory.type !== "directory") {
        return null;
    }

    if (parentDirectory.children[DirName].type){}
    
//do i wanna finish this no no i don't
}


//rahhhhhhh