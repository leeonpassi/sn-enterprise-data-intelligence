import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    '3bb1c87277e65dce9c6371652c577429': {
                        table: 'sn_aia_usecase'
                        id: '3bb1c87277e65dce9c6371652c577429'
                    }
                    'agent-access': {
                        table: 'sys_security_acl'
                        id: '0eebccb9e9934e08a5e1f476748b2177'
                    }
                    api: {
                        table: 'sys_ws_definition'
                        id: '9e6e3b6692574575b48515b5858625b2'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'e70ef1d5f7e7446fb1b3a71e7907dc8b'
                    }
                    cc606818e7fa57cda6b4d53b4283ffb4: {
                        table: 'sn_aia_agent'
                        id: 'cc606818e7fa57cda6b4d53b4283ffb4'
                    }
                    'deny-create': {
                        table: 'sys_security_acl'
                        id: '8119f7a687f44960829d58205362317a'
                    }
                    'deny-delete': {
                        table: 'sys_security_acl'
                        id: '8196a998a58049e69e268e60a06271c3'
                    }
                    'deny-write': {
                        table: 'sys_security_acl'
                        id: '8e2ba90d75bd43ba8782d815555d6766'
                    }
                    'flow-access': {
                        table: 'sys_security_acl'
                        id: '48b1f1b555fb41508e8738abac308217'
                    }
                    invoke: {
                        table: 'sys_security_acl'
                        id: '2b4688f5f79c4eb0bd876fb4f95ab210'
                    }
                    nav: {
                        table: 'sys_app_application'
                        id: 'aaa97dadab2d460b95036902c0c14ab4'
                    }
                    open: {
                        table: 'sys_app_module'
                        id: '5a1e767a0d374f80a664639f447d8837'
                    }
                    operate: {
                        table: 'sys_ws_operation'
                        id: 'b9240590981e454983e87e1a188f12d0'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: 'e3377b619fa742bebd102b1a3cfa5114'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'a233190e9315419aa04f7101f580a5e4'
                    }
                    page: {
                        table: 'sys_security_acl'
                        id: '012c487d393f4165ad3aad636a90515f'
                    }
                    src_server_brief_js: {
                        table: 'sys_module'
                        id: '143b4a7c6662463188102b8353918ac3'
                    }
                    src_server_inspect_js: {
                        table: 'sys_module'
                        id: '34a5b22ee26e4dc79d47853841726871'
                    }
                    src_server_operate_js: {
                        table: 'sys_module'
                        id: '749b467dffdc45d9815ecccde8d20984'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '00ef02b870a249889f748725275b16d6'
                        key: {
                            name: 'x_snc_ai_intel_case'
                            element: 'disposition'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '036a6d43f46041609c5ad9ead412052d'
                        key: {
                            name: 'x_snc_ai_intel_case'
                            element: 'rationale'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '03ac1dfedcac4465abc5eef2b9887709'
                        key: {
                            name: 'x_snc_ai_intel_case'
                            element: 'disposition'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '08cf644b1c8b44af823159e936307a30'
                        key: {
                            name: 'x_snc_ai_intel_case'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '19cb486b1d824fa4aa3cfc7a459ffa5c'
                        key: {
                            name: 'x_snc_ai_intel_case'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: '1f1f7f8e9ebb41d88fab4839c26c4b09'
                        key: {
                            name: 'x_snc_ai_intel_inspect'
                        }
                    },
                    {
                        table: 'sn_aia_usecase_config_override'
                        id: '36a74cac193b422b8959e7d3c304ab03'
                        key: {
                            usecase_configuration: '3bb1c87277e65dce9c6371652c577429'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '3b07ad31660e4c4583e1639da74289a5'
                        key: {
                            agent: 'cc606818e7fa57cda6b4d53b4283ffb4'
                            tool: '1f1f7f8e9ebb41d88fab4839c26c4b09'
                            name: 'x_snc_ai_intel_inspect'
                        }
                    },
                    {
                        table: 'sn_aia_team_member'
                        id: '3d97e0cd9f49493e8819b034d6ea70e1'
                        key: {
                            agent: 'cc606818e7fa57cda6b4d53b4283ffb4'
                            team: {
                                id: '8daff6ff69694c04bbec6604237f5e29'
                                key: {
                                    name: 'Enterprise Data Intelligence specialists'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '4477872baf0c456f90a77db235c6050f'
                        key: {
                            name: 'x_snc_ai_intel_assist.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: '4ef20a3275434489a00fbefbf1c8c8c5'
                        key: {
                            target_id: '3bb1c87277e65dce9c6371652c577429'
                            version_name: 'Operator request'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '50b4609acc134ae6aa4f45d6e538a83d'
                        key: {
                            name: 'x_snc_ai_intel_case'
                            element: 'evidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '54c2a13da454422587cc0836bbaae141'
                        key: {
                            name: 'x_snc_ai_intel.operator'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: '5bae709cd94f4dedab0e811a41f571ca'
                        key: {
                            name: 'x_snc_ai_intel_brief'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: '61952db6bd2e4248ba96c540ed0e59cc'
                        key: {
                            agent: '3bb1c87277e65dce9c6371652c577429'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '6211519e0cf242b1b94909c18fc1c366'
                        key: {
                            name: 'x_snc_ai_intel/bundle'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '667a6b68d49d45b0ae39f5c4c119aa00'
                        key: {
                            sys_security_acl: 'e3377b619fa742bebd102b1a3cfa5114'
                            sys_user_role: {
                                id: '54c2a13da454422587cc0836bbaae141'
                                key: {
                                    name: 'x_snc_ai_intel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '78bfaf511e1b4099be3c9fe13931be8d'
                        key: {
                            endpoint: 'x_snc_ai_intel_assist.do'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '849a35a440e047859506163ce23623d7'
                        key: {
                            application_file: '78bfaf511e1b4099be3c9fe13931be8d'
                            source_artifact: '4477872baf0c456f90a77db235c6050f'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '8d869fdcbf704c70ae8a259a93bc170b'
                        key: {
                            application_file: 'bc6ea52e897d4494a07cf1a11d460422'
                            source_artifact: '4477872baf0c456f90a77db235c6050f'
                        }
                    },
                    {
                        table: 'sn_aia_team'
                        id: '8daff6ff69694c04bbec6604237f5e29'
                        key: {
                            name: 'Enterprise Data Intelligence specialists'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '94c9be836d114c35a8a4d82f3e71f691'
                        key: {
                            application_file: '6211519e0cf242b1b94909c18fc1c366'
                            source_artifact: '4477872baf0c456f90a77db235c6050f'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a3b53b9fcc1040f5aa5d0ff05121b901'
                        key: {
                            sys_security_acl: '2b4688f5f79c4eb0bd876fb4f95ab210'
                            sys_user_role: {
                                id: '54c2a13da454422587cc0836bbaae141'
                                key: {
                                    name: 'x_snc_ai_intel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a81d15c1a30d469d93457a1837d9c709'
                        key: {
                            name: 'x_snc_ai_intel_case'
                            element: 'subject'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: 'b10f5dc5d1be4cf488fdee5887774d33'
                        key: {
                            agent: 'cc606818e7fa57cda6b4d53b4283ffb4'
                            tool: '5bae709cd94f4dedab0e811a41f571ca'
                            name: 'x_snc_ai_intel_brief'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bc26237e08274585b6348e85a8505fbe'
                        key: {
                            name: 'x_snc_ai_intel_case'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'bc6ea52e897d4494a07cf1a11d460422'
                        key: {
                            name: 'x_snc_ai_intel/bundle.js.map'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: 'bcb0da93f7864923a2e6d53d394a9ec2'
                        key: {
                            agent: 'cc606818e7fa57cda6b4d53b4283ffb4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'be552f7bb53d49f0a29e53dc42fc7f40'
                        key: {
                            name: 'x_snc_ai_intel_case'
                            element: 'evidence'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cd0d724775f542aab9e1a6aa0c685ddd'
                        key: {
                            sys_security_acl: '0eebccb9e9934e08a5e1f476748b2177'
                            sys_user_role: {
                                id: '54c2a13da454422587cc0836bbaae141'
                                key: {
                                    name: 'x_snc_ai_intel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: 'd800f18ed6d24d83838d1876ef764505'
                        key: {
                            target_id: 'cc606818e7fa57cda6b4d53b4283ffb4'
                            version_name: 'Evidence review'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd9fdc4922dd04f3fb5f6817a7c7a1775'
                        key: {
                            name: 'x_snc_ai_intel_case'
                            element: 'subject'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e2253ae6a4934d97b6479f2d42adaedf'
                        key: {
                            name: 'x_snc_ai_intel_case'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f2f577c0f812473ea1cf17fae8e1be42'
                        key: {
                            sys_security_acl: '012c487d393f4165ad3aad636a90515f'
                            sys_user_role: {
                                id: '54c2a13da454422587cc0836bbaae141'
                                key: {
                                    name: 'x_snc_ai_intel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fa907bfb73914315a6aa74db176d39d6'
                        key: {
                            sys_security_acl: '48b1f1b555fb41508e8738abac308217'
                            sys_user_role: {
                                id: '54c2a13da454422587cc0836bbaae141'
                                key: {
                                    name: 'x_snc_ai_intel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_agent_config'
                        id: 'faede5d1ee434c338f245ebb04efc71b'
                        key: {
                            agent: 'cc606818e7fa57cda6b4d53b4283ffb4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fe74c24a1e174da5be645d35054ff5ab'
                        key: {
                            name: 'x_snc_ai_intel_case'
                            element: 'rationale'
                        }
                    },
                ]
            }
        }
    }
}
