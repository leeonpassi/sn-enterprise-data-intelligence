import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    api: {
                        table: 'sys_ws_definition'
                        id: 'ac46048ca00e4580bfc0f5fdd645293e'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'b45c0abc8d0f4694b4deb60213829256'
                    }
                    'deny-create': {
                        table: 'sys_security_acl'
                        id: '89e0b8ae93654f0cb16960fd2209a792'
                    }
                    'deny-delete': {
                        table: 'sys_security_acl'
                        id: 'b0aac54ae6a64e7797b3ed367f194280'
                    }
                    'deny-write': {
                        table: 'sys_security_acl'
                        id: '0e4cb2ad47a64591ba2f83193b39d76b'
                    }
                    invoke: {
                        table: 'sys_security_acl'
                        id: '587850e26b6b4bc489e9d91676cde6c6'
                    }
                    nav: {
                        table: 'sys_app_application'
                        id: '4cdc081113c9434980d33a504e937b7c'
                    }
                    open: {
                        table: 'sys_app_module'
                        id: '8673c05f16f045b9a873f5926f0bf464'
                    }
                    operate: {
                        table: 'sys_ws_operation'
                        id: '0b8815a3fc6944209992ec4e3574753e'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: 'bc59292a2acb4d3da8d1bf059eecfb7a'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '79ee3c8eacfb4a5e9030fc7d97f99592'
                    }
                    page: {
                        table: 'sys_security_acl'
                        id: '1baf5c4997464500b0c38d899e947375'
                    }
                    src_server_operate_js: {
                        table: 'sys_module'
                        id: '461649c548024e818a4d8d02f5ac7c29'
                    }
                }
                composite: [
                    {
                        table: 'sys_documentation'
                        id: '1e4cda76769c4df58d9e6c70af3e5f7a'
                        key: {
                            name: 'x_snc_wf_intel_case'
                            element: 'rationale'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '23ea2d96eb6c48a9a3701b14f4428c95'
                        key: {
                            name: 'x_snc_wf_intel_case'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '368454af497c41548268ba12494d5a23'
                        key: {
                            name: 'x_snc_wf_intel_case'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '3b81acac304c4cad97d52251878774a0'
                        key: {
                            name: 'x_snc_wf_intel_live.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '3c09fc589e2b41f08ba8b2ebe9425918'
                        key: {
                            name: 'x_snc_wf_intel_case'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '472f4db9da0a4b748c958b47f6a61279'
                        key: {
                            application_file: '91e4a932b26740b4b0a669d138cfacef'
                            source_artifact: '3b81acac304c4cad97d52251878774a0'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '48ec53718de24a968029ed6dee47f025'
                        key: {
                            name: 'x_snc_wf_intel.operator'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '56bcf3fc5b4548ef8f0b50a710608b4b'
                        key: {
                            name: 'x_snc_wf_intel_case'
                            element: 'evidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6bfb0b98d9834e96a9963d72fc5478de'
                        key: {
                            name: 'x_snc_wf_intel_case'
                            element: 'subject'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '6e43e710b8dd4853803aab8ddb6251de'
                        key: {
                            name: 'x_snc_wf_intel_case'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '7053bfa84fbd4085bf4948a2454b44ba'
                        key: {
                            endpoint: 'x_snc_wf_intel_live.do'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7ea6430c516040b985582c164e259f4e'
                        key: {
                            name: 'x_snc_wf_intel_case'
                            element: 'subject'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '898405eb72894f0b8f3a706366fcf0fe'
                        key: {
                            name: 'x_snc_wf_intel_case'
                            element: 'disposition'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '91e4a932b26740b4b0a669d138cfacef'
                        key: {
                            name: 'x_snc_wf_intel/bundle'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9e2b162ad15b4390ab5fffa4634153d6'
                        key: {
                            name: 'x_snc_wf_intel_case'
                            element: 'rationale'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ac712a5d2f0a440980a4c8f88cf7049d'
                        key: {
                            name: 'x_snc_wf_intel_case'
                            element: 'disposition'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b9296d0177c845dbaf8153c7a0e011b6'
                        key: {
                            sys_security_acl: '587850e26b6b4bc489e9d91676cde6c6'
                            sys_user_role: {
                                id: '48ec53718de24a968029ed6dee47f025'
                                key: {
                                    name: 'x_snc_wf_intel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b94f74262bab4e7d844f7a28f54543f8'
                        key: {
                            name: 'x_snc_wf_intel_case'
                            element: 'evidence'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'e285efcd79ca473f8d2fec8187f88f6c'
                        key: {
                            application_file: '7053bfa84fbd4085bf4948a2454b44ba'
                            source_artifact: '3b81acac304c4cad97d52251878774a0'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e6f868e19cbf4f53932cfd18209dfb68'
                        key: {
                            sys_security_acl: '1baf5c4997464500b0c38d899e947375'
                            sys_user_role: {
                                id: '48ec53718de24a968029ed6dee47f025'
                                key: {
                                    name: 'x_snc_wf_intel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'e864d4702a1d48879d657cb001dcd983'
                        key: {
                            name: 'x_snc_wf_intel/bundle.js.map'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e9312f58c7554a789563d81f3fd08b52'
                        key: {
                            sys_security_acl: 'bc59292a2acb4d3da8d1bf059eecfb7a'
                            sys_user_role: {
                                id: '48ec53718de24a968029ed6dee47f025'
                                key: {
                                    name: 'x_snc_wf_intel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'f5f871509cdc4e42b65fc73cb53e7162'
                        key: {
                            application_file: 'e864d4702a1d48879d657cb001dcd983'
                            source_artifact: '3b81acac304c4cad97d52251878774a0'
                        }
                    },
                ]
            }
        }
    }
}
