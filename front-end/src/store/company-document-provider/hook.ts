import { CompanyProfileDocumentContextType } from "./context";
import { createDocument, getDocument, deleteDocument } from "@/model/profile_document/model";
import { useStoreState } from "zustand-x";
import { CompanyProfileDocumentStore } from "./store";
import { ProfileDocumentData } from "@/model/profile_document/schema";
import { useAuth } from "@/auth/hooks";
import { deleteUploadDocument } from "@/model/media/model";

export const useCompanyProfileDocument = (): CompanyProfileDocumentContextType => {
    const { auth } = useAuth()
    const [companyProfileDocument, setCompanyProfileDocument] = useStoreState(CompanyProfileDocumentStore, "companyProfileDocument")
    const [loading, setLoading] = useStoreState(CompanyProfileDocumentStore, "loading")
    const [error, setError] = useStoreState(CompanyProfileDocumentStore, "error")
    const createCompanyProfileDocument = (data: ProfileDocumentData): void => {
        setLoading(true)
        createDocument(data)
            .then((result) => {
                const list = []
                let isExists = false;
                if (companyProfileDocument) {
                    for (const item of companyProfileDocument) {
                        if (item[0].document_type === result.document_type) {
                            isExists = true;
                            list.push(item.concat([result]))
                        } else {
                            list.push(item)
                        }
                    }
                }
                if (!isExists) {
                    list.push([result])
                }
                setCompanyProfileDocument(list)
            }).catch((err: any) => {
                setError(err.message || "Something went wrong")
            }).finally(() => {
                setLoading(false)
            })
    }

    const deleteCompanyProfileDocument = (documentId: string) => {
        setLoading(true)
        deleteDocument(documentId).then(() => {
            if (companyProfileDocument) {
                setCompanyProfileDocument(companyProfileDocument.map((item) => {
                    return item.filter((val) => val.documentId !== documentId)
                }).filter((item) => item.length > 0))
            }
        }).catch((err: any) => {
            setError(err.message || "Somethig went wrong")
        }).finally(() => {
            setLoading(false)
        })
    }

    const getCompanyProfileDocument = () => {
        setLoading(true)
        const userId = auth?.user?.id;
        if (userId) {
            getDocument(userId).then((result) => {
                const treeData = result.reduce((sum: ProfileDocumentData[][], item: ProfileDocumentData) => {
                    const index = sum.findIndex((val: ProfileDocumentData[]) => val[0].document_type == item.document_type);
                    if (index >= 0) {
                        sum[index].push(item)
                    } else {
                        sum.push([item])
                    }
                    return sum
                }, [] as ProfileDocumentData[][])
                setCompanyProfileDocument(treeData)
            }).catch((err: any) => {
                setError(err.message || "Something went wrong")
            }).finally(() => {
                setLoading(false)
            })
        }
    }

    const deleteUploadedDocument = (fileId: number) => {
        setLoading(true)
        deleteUploadDocument(fileId).then((result: any) => {
            console.log(result)
        }).catch((err: any) => {
            setError(err.message || "Something went wrong")
        }).finally(() => {
            setLoading(false);
        })
    }

    return {
        companyProfileDocument,
        loading,
        error,
        createCompanyProfileDocument,
        deleteCompanyProfileDocument,
        getCompanyProfileDocument,
        deleteUploadedDocument
    }
}